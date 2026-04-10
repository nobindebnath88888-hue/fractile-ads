import React, { useEffect, useRef } from 'react';

const FractalAd = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let angle = 0;

    const drawFractal = (x, y, len, angle, branchWidth) => {
      ctx.beginPath();
      ctx.save();
      ctx.strokeStyle = `rgba(99, 102, 241, ${len / 150})`; // Slate blue fade
      ctx.lineWidth = branchWidth;
      ctx.translate(x, y);
      ctx.rotate(angle * Math.PI / 180);
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -len);
      ctx.stroke();

      if (len < 10) {
        // EMBEDDED BRANDING: At the tips of the fractals
        ctx.fillStyle = "rgba(248, 250, 252, 0.5)";
        ctx.font = "8px monospace";
        ctx.fillText("PORIMOL'S", 5, 0);
        ctx.restore();
        return;
      }

      // Recursive "Brain Exercise" branches
      drawFractal(0, -len, len * 0.75, angle + 25, branchWidth * 0.7);
      drawFractal(0, -len, len * 0.75, angle - 25, branchWidth * 0.7);

      ctx.restore();
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      // The slow "Pulse" that aids brain restoration
      const pulseAngle = Math.sin(Date.now() / 2000) * 10; 
      drawFractal(canvas.width / 2, canvas.height - 50, 120, pulseAngle, 10);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return (
    <div style={{ 
      position: 'relative', 
      width: '100%', 
      height: '400px', 
      backgroundColor: '#020617', // Deep night focus
      borderRadius: '12px',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <canvas ref={canvasRef} width={600} height={400} />
      
      {/* THE SUBTLE AD OVERLAY */}
      <div style={{
        position: 'absolute',
        bottom: '20px',
        textAlign: 'center',
        color: 'rgba(248, 250, 252, 0.6)',
        fontFamily: 'sans-serif'
      }}>
        <p style={{ fontSize: '0.8rem', letterSpacing: '2px' }}>BRAIN RESTORATION IN PROGRESS</p>
        <h3 style={{ margin: '5px 0', color: '#818cf8' }}>Powered by Porimol's</h3>
      </div>
    </div>
  );
};

export default FractalAd;
