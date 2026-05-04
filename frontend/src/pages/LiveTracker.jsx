import { useEffect, useRef, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { fetchRecentTrackerEvents, sendTrackerEvent } from '../services/api';
import * as posedetection from '@tensorflow-models/pose-detection';
import '@tensorflow/tfjs-backend-webgl';

const LiveTracker = () => {
  const { token } = useAuth();
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const detectorRef = useRef(null);
  const animationRef = useRef(0);
  const lastPoseRef = useRef(null);
  const frameCountRef = useRef(0);
  const [status, setStatus] = useState('Click Start to begin camera-based pose tracking.');
  const [tracking, setTracking] = useState(false);
  const [history, setHistory] = useState([]);
  const [poseLoading, setPoseLoading] = useState(false);
  const [movement, setMovement] = useState(0);

  useEffect(() => {
    loadHistory();
    return () => {
      stopTracking();
    };
  }, []);

  const loadHistory = async () => {
    if (!token) return;
    try {
      const data = await fetchRecentTrackerEvents(token);
      setHistory(data.events || []);
    } catch (error) {
      console.error(error);
    }
  };

  const drawPose = (poses) => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas || !poses?.length) return;

    const ctx = canvas.getContext('2d');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const pose = poses[0];
    ctx.strokeStyle = '#5eead4';
    ctx.fillStyle = '#22c55e';
    ctx.lineWidth = 2;

    pose.keypoints.forEach((keypoint) => {
      if (keypoint.score > 0.4) {
        ctx.beginPath();
        ctx.arc(keypoint.x, keypoint.y, 5, 0, 2 * Math.PI);
        ctx.fill();
      }
    });
  };

  const computeMovement = (pose) => {
    const previous = lastPoseRef.current;
    if (!previous || !pose || !pose.keypoints?.length) return 0;

    let total = 0;
    let count = 0;
    pose.keypoints.forEach((keypoint, index) => {
      const prev = previous.keypoints[index];
      if (!prev || keypoint.score < 0.4 || prev.score < 0.4) return;
      const dx = keypoint.x - prev.x;
      const dy = keypoint.y - prev.y;
      total += Math.sqrt(dx * dx + dy * dy);
      count += 1;
    });
    return count ? total / count : 0;
  };

  const sendPoseEvent = async (poseData, movementValue) => {
    if (!token) return;
    try {
      await sendTrackerEvent(token, {
        type: 'camera-pose',
        timestamp: Date.now(),
        data: {
          movement: movementValue,
          keypoints: poseData.keypoints.map((kp) => ({
            name: kp.name,
            x: kp.x,
            y: kp.y,
            score: kp.score,
          })),
        },
      });
      await loadHistory();
    } catch (error) {
      console.error('Could not send pose event', error);
    }
  };

  const processFrame = async () => {
    const video = videoRef.current;
    const detector = detectorRef.current;
    if (!video || !detector || video.readyState < 2) {
      animationRef.current = requestAnimationFrame(processFrame);
      return;
    }

    const poses = await detector.estimatePoses(video, { flipHorizontal: true });
    if (poses?.length) {
      drawPose(poses);
      const currentMovement = computeMovement(poses[0]);
      setMovement(currentMovement.toFixed(2));

      frameCountRef.current += 1;
      if (frameCountRef.current >= 30) {
        await sendPoseEvent(poses[0], currentMovement);
        frameCountRef.current = 0;
      }
      lastPoseRef.current = poses[0];
    }

    animationRef.current = requestAnimationFrame(processFrame);
  };

  const initCamera = async () => {
    if (!navigator.mediaDevices?.getUserMedia) {
      setStatus('Camera not supported by this browser.');
      return false;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
      const video = videoRef.current;
      if (!video) return false;
      video.srcObject = stream;
      await video.play();
      return true;
    } catch (error) {
      console.error(error);
      setStatus('Camera access was denied or could not be opened.');
      return false;
    }
  };

  const createDetector = async () => {
    setPoseLoading(true);
    try {
      const detector = await posedetection.createDetector(posedetection.SupportedModels.MoveNet, {
        modelType: posedetection.movenet.modelType.SINGLEPOSE_LIGHTNING,
      });
      detectorRef.current = detector;
      return true;
    } catch (error) {
      console.error('Failed to load pose detector', error);
      setStatus('Failed to load pose detector. Please refresh and try again.');
      return false;
    } finally {
      setPoseLoading(false);
    }
  };

  const startTracking = async () => {
    setStatus('Starting camera and loading pose model...');
    const cameraReady = await initCamera();
    if (!cameraReady) return;

    const detectorReady = await createDetector();
    if (!detectorReady) return;

    setTracking(true);
    setStatus('Camera tracker active. Move your body in front of the camera.');
    animationRef.current = requestAnimationFrame(processFrame);
  };

  const stopTracking = () => {
    const video = videoRef.current;
    if (video?.srcObject) {
      const tracks = video.srcObject.getTracks();
      tracks.forEach((track) => track.stop());
      video.srcObject = null;
    }
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
      animationRef.current = 0;
    }
    if (detectorRef.current?.dispose) {
      detectorRef.current.dispose();
      detectorRef.current = null;
    }
    setTracking(false);
    setStatus('Camera tracking stopped.');
  };

  return (
    <div className="space-y-8">
      <section className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-glow backdrop-blur-xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-white">Live Camera Tracker</h1>
            <p className="mt-2 text-slate-400">Track body movement using your webcam and save pose events to the database.</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              disabled={tracking || poseLoading}
              onClick={startTracking}
              className="rounded-full bg-neon px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-neon/90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {poseLoading ? 'Loading model...' : 'Start Camera'}
            </button>
            <button
              type="button"
              disabled={!tracking}
              onClick={stopTracking}
              className="rounded-full bg-slate-800 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              Stop Tracking
            </button>
          </div>
        </div>

        <div className="mt-6 rounded-3xl bg-slate-950 p-4 text-slate-300">
          <p className="text-sm text-neon/80">Status</p>
          <p className="mt-2 text-sm">{status}</p>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl bg-slate-950 p-5 text-slate-300">
            <h2 className="text-xl font-semibold text-white">Camera preview</h2>
            <div className="relative mt-4 overflow-hidden rounded-3xl border border-white/10 bg-black">
              <video ref={videoRef} className="h-[320px] w-full bg-black object-cover" playsInline muted />
              <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
            </div>
            <div className="mt-4 text-sm text-slate-400">
              Movement score: <span className="text-white">{movement}</span>
            </div>
          </div>

          <div className="rounded-3xl bg-slate-950 p-5 text-slate-300">
            <h2 className="text-xl font-semibold text-white">Recent saved events</h2>
            {history.length ? (
              <div className="mt-4 space-y-3 text-sm">
                {history.map((event) => (
                  <div key={event._id} className="rounded-2xl border border-white/10 bg-slate-900 p-3">
                    <p className="text-white">{new Date(event.timestamp).toLocaleTimeString()}</p>
                    <p className="text-slate-400">Type: {event.type}</p>
                    <p className="text-slate-400">Movement: {event.data?.movement?.toFixed?.(2) ?? 'N/A'}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-sm text-slate-400">No tracker data saved yet.</p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default LiveTracker;
