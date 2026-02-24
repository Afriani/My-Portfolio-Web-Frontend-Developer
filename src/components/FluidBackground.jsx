import React, { useEffect, useRef } from 'react';
import initFluidCursor from '../hooks/useFluidCursor.js'; // renamed from useFluidCursor

const FluidBackground = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        if (canvasRef.current) {
            initFluidCursor(canvasRef.current);
        }
    }, []);

    return (
        <canvas
            id="fluid"
            ref={canvasRef}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100vw',
                height: '100vh',
                zIndex: -1,
                pointerEvents: 'none',
            }}
        />
    );
};

export default FluidBackground;