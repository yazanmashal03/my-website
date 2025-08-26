import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faRunning, faClock, faMapMarkerAlt, faTachometerAlt, faHeart, faCalendarAlt } from '@fortawesome/free-solid-svg-icons';
import { faStrava } from '@fortawesome/free-brands-svg-icons';
import './Sporting.css';

export default function Sporting() {
    const [latestRun, setLatestRun] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [lastUpdated, setLastUpdated] = useState(null);

    useEffect(() => {
        fetchStravaData();
    }, []);

    const fetchStravaData = async () => {
        try {
            setLoading(true);
            const response = await fetch('/strava-data.json');
            
            if (!response.ok) {
                throw new Error('Failed to load Strava data');
            }

            const data = await response.json();
            
            if (data.latestRun) {
                setLatestRun(data.latestRun);
                setLastUpdated(data.lastUpdated ? new Date(data.lastUpdated).toLocaleString() : null);
            } else {
                setError('No running data available');
            }
            
            setLoading(false);
        } catch (err) {
            console.error('Error fetching Strava data:', err);
            setError('Failed to load running data');
            setLoading(false);
        }
    };

    const formatTime = (seconds) => {
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;
        
        if (hours > 0) {
            return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
        }
        return `${minutes}:${secs.toString().padStart(2, '0')}`;
    };

    const formatPace = (speed) => {
        const paceSeconds = 1000 / speed; // seconds per km
        const paceMinutes = Math.floor(paceSeconds / 60);
        const paceSecs = Math.floor(paceSeconds % 60);
        return `${paceMinutes}:${paceSecs.toString().padStart(2, '0')}/km`;
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    if (loading) {
        return (
            <div className="sporting-container">
                <div className="loading-spinner">
                    <FontAwesomeIcon icon={faRunning} spin />
                    <p>Loading the latest run...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="sporting-container">
                <div className="error-message">
                    <p>{error}</p>
                    <p>Please try again later.</p>
                </div>
            </div>
            );
    }

    return (
        <div className="sporting-container">
            {/* My personal fitness goals with dot points */}
            <div className="fitness-goals">
                <h1>My Fitness Goals<sup>†</sup></h1>
                <ul>
                    <li><input type="checkbox" checked={false} className="goal-checkbox" />Run a half-marathon (21km)</li>
                    <li><input type="checkbox" checked={false} className="goal-checkbox" />Run a marathon (42km)</li>
                    <li><input type="checkbox" checked={false} className="goal-checkbox" />Do an ironman 70.3 (1.9km swim, 90km bike, 21.1km run)</li>
                    <li><input type="checkbox" checked={false} className="goal-checkbox" />Do an ironman (3.8km swim, 180.2km bike, 42.2km run)</li>
                </ul>
            </div>
            <p className="fitness-note"><sup>†</sup> These goals are only fulfilled if I participate in official events.</p>
            {latestRun && (
                <div className="strava-widget">
                    <div className="widget-header">
                        <h2>Latest Run</h2>
                        <a 
                            href={`https://www.strava.com/activities/${latestRun.id}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="strava-link"
                        >
                            <FontAwesomeIcon icon={faStrava} />
                            View on Strava
                        </a>
                    </div>

                    <div className="run-card">
                        <div className="run-header">
                            <h3>{latestRun.name}</h3>
                            <div className="run-date">
                                <FontAwesomeIcon icon={faCalendarAlt} />
                                {formatDate(latestRun.start_date)}
                            </div>
                        </div>

                        <div className="run-stats">
                            <div className="stat-item">
                                <FontAwesomeIcon icon={faMapMarkerAlt} />
                                <div className="stat-content">
                                    <span className="stat-value">{(latestRun.distance / 1000).toFixed(1)}</span>
                                    <span className="stat-label">Distance (km)</span>
                                </div>
                            </div>

                            <div className="stat-item">
                                <FontAwesomeIcon icon={faClock} />
                                <div className="stat-content">
                                    <span className="stat-value">{formatTime(latestRun.moving_time)}</span>
                                    <span className="stat-label">Duration</span>
                                </div>
                            </div>

                            <div className="stat-item">
                                <FontAwesomeIcon icon={faTachometerAlt} />
                                <div className="stat-content">
                                    <span className="stat-value">{formatPace(latestRun.average_speed)}</span>
                                    <span className="stat-label">Average Pace</span>
                                </div>
                            </div>

                            <div className="stat-item">
                                <FontAwesomeIcon icon={faHeart} />
                                <div className="stat-content">
                                    <span className="stat-value">{latestRun.average_heartrate || 'N/A'}</span>
                                    <span className="stat-label">Avg HR (bpm)</span>
                                </div>
                            </div>
                        </div>

                        <div className="run-details">
                            <div className="detail-row">
                                <span>Elevation Gain:</span>
                                <span>{latestRun.total_elevation_gain}m</span>
                            </div>
                            <div className="detail-row">
                                <span>Max Speed:</span>
                                <span>{latestRun.max_speed ? (latestRun.max_speed * 3.6).toFixed(1) : 'N/A'} km/h</span>
                            </div>
                            <div className="detail-row">
                                <span>Max Heart Rate:</span>
                                <span>{latestRun.max_heartrate || 'N/A'} bpm</span>
                            </div>
                        </div>

                        {lastUpdated && (
                            <div className="last-updated">
                                <small>Last updated: {lastUpdated}</small>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}