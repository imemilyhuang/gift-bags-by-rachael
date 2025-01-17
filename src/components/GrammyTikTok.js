import React from 'react';

const ViralTikToks = () => {
    return (
        <div style={{ display: 'flex', gap: '20px' }}>
            <iframe
                src="https://www.tiktok.com/embed/7194497308183088427"
                style={{
                    maxWidth: '605px',
                    minWidth: '325px',
                    width: '100%',
                    height: '780px',
                    border: 'none',
                }}
                scrolling="no"
                allow="encrypted-media"
            ></iframe>
            <iframe
                src="https://www.tiktok.com/embed/7079113621690731819"
                style={{
                    maxWidth: '605px',
                    minWidth: '325px',
                    width: '100%',
                    height: '780px',
                    border: 'none',
                }}
                scrolling="no"
                allow="encrypted-media"
            ></iframe>
        </div>
    );
};

export default ViralTikToks;
