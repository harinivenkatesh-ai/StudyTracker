import { useState, useEffect } from "react";
import Card from "./Card";
import SessionCard from "./SessionCard";

function Dashboard() {

    const [sessions, setSessions] = useState(12);
    const [subject, setSubject] = useState("");
    const [duration, setDuration] = useState("");
    const [recentSessions, setRecentSessions] = useState(() => {

        const savedSessions = localStorage.getItem("studySessions");

        return savedSessions
            ? JSON.parse(savedSessions)
            : [
                {
                    subject: "DSA",
                    duration: "2 Hours"
                },
                {
                    subject: "DBMS",
                    duration: "1.5 Hours"
                }
            ];

    });
    useEffect(() => {

        localStorage.setItem(
            "studySessions",
            JSON.stringify(recentSessions)
        );

    }, [recentSessions]);
    const dashboardData = [
        {
            title: "Study Hours",
            value: "5 Hours"
        },
        {
            title: "Current Streak",
            value: "7 Days"
        },
        {
            title: "Sessions",
            value: sessions
        }
    ];

    return (
        <main className="dashboard">
            <h1>Dashboard Overview</h1>

            {/* Cards Section */}
            <section className="cards-container">

                {dashboardData.map((card, index) => (
                    <Card
                        key={index}
                        title={card.title}
                        value={card.value}
                    />
                ))}

            </section>

            {/* Charts Section */}
            <section className="charts-section">
                <div className="chart-box">
                    <h2>Weekly Progress</h2>
                </div>

                <div className="chart-box">
                    <h2>Subject Distribution</h2>
                </div>
            </section>
            <section className="form-section">
                <h2>Add Study Session</h2>

                <input
                    type="text"
                    placeholder="Subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Duration"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                />

                <button
                    onClick={() => {
                        setSessions(sessions + 1);

                        const newSession = {
                            subject: subject,
                            duration: duration
                        };

                        setRecentSessions([
                            newSession,
                            ...recentSessions
                        ]);

                        setSubject("");
                        setDuration("");
                    }}
                >
                    Add Study Session
                </button>
            </section>
            {/* Recent Sessions Section */}
            <section className="sessions-section">
                <h2>Recent Sessions</h2>

                {recentSessions.map((session, index) => (
                    <SessionCard
                        key={index}
                        session={session}
                        onDelete={() => {

                            const updatedSessions = recentSessions.filter(
                                (_, i) => i !== index
                            );

                            setRecentSessions(updatedSessions);

                            setSessions(sessions - 1);

                        }}
                    />
                ))}
            </section>
        </main>
    );
}

export default Dashboard;