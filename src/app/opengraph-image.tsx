import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Sanusi Abdulfatai - GIS & Remote Sensing Specialist';
export const size = {
    width: 1200,
    height: 630,
};
export const contentType = 'image/png';

export default async function Image() {
    return new ImageResponse(
        (
            <div
                style={{
                    height: '100%',
                    width: '100%',
                    display: 'flex',
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)',
                    fontFamily: 'system-ui, sans-serif',
                    position: 'relative',
                }}
            >
                {/* Background pattern - topographic lines */}
                <div
                    style={{
                        position: 'absolute',
                        inset: 0,
                        opacity: 0.1,
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%2300bcd4' fill-opacity='0.4' fill-rule='evenodd'/%3E%3C/svg%3E")`,
                    }}
                />

                {/* Monogram */}
                <div
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: '200px',
                        height: '200px',
                        marginRight: '60px',
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #00bcd4 0%, #009688 100%)',
                        boxShadow: '0 0 60px rgba(0, 188, 212, 0.4)',
                        fontSize: '120px',
                        fontWeight: 'bold',
                        color: '#0f172a',
                    }}
                >
                    S
                </div>

                {/* Text content */}
                <div
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'flex-start',
                    }}
                >
                    <div
                        style={{
                            fontSize: '56px',
                            fontWeight: 'bold',
                            color: '#ffffff',
                            marginBottom: '12px',
                            letterSpacing: '-0.02em',
                        }}
                    >
                        Sanusi Abdulfatai
                    </div>
                    <div
                        style={{
                            fontSize: '28px',
                            color: '#94a3b8',
                            marginBottom: '24px',
                        }}
                    >
                        GIS & Remote Sensing Specialist
                    </div>
                    <div
                        style={{
                            display: 'flex',
                            gap: '12px',
                        }}
                    >
                        <div
                            style={{
                                fontSize: '16px',
                                color: '#00bcd4',
                                padding: '8px 16px',
                                borderRadius: '20px',
                                border: '1px solid rgba(0, 188, 212, 0.3)',
                                background: 'rgba(0, 188, 212, 0.1)',
                            }}
                        >
                            GeoAI
                        </div>
                        <div
                            style={{
                                fontSize: '16px',
                                color: '#00bcd4',
                                padding: '8px 16px',
                                borderRadius: '20px',
                                border: '1px solid rgba(0, 188, 212, 0.3)',
                                background: 'rgba(0, 188, 212, 0.1)',
                            }}
                        >
                            Esri YSA &apos;25
                        </div>
                        <div
                            style={{
                                fontSize: '16px',
                                color: '#00bcd4',
                                padding: '8px 16px',
                                borderRadius: '20px',
                                border: '1px solid rgba(0, 188, 212, 0.3)',
                                background: 'rgba(0, 188, 212, 0.1)',
                            }}
                        >
                            Defense GIS
                        </div>
                    </div>
                </div>
            </div >
        ),
        {
            ...size,
        }
    );
}
