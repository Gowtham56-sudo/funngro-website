import React from 'react';

const TeenPage = () => {
    return (
        <div>
            <header className="hero">
                <h1>Join Funngro Today</h1>
                <p>Gain skills, build your portfolio, and earn money</p>
            </header>
            <div className="container">
                <section className="section">
                    <h2>Why Join Funngro?</h2>
                    <div className="grid">
                        <div className="card">
                            <h3>Real-World Experience</h3>
                            <p>Work on projects from top companies and gain valuable experience that will set you apart from the competition.</p>
                        </div>
                        <div className="card">
                            <h3>Skill Development</h3>
                            <p>Learn new skills in areas like marketing, design, and coding, and get certified for your accomplishments.</p>
                        </div>
                        <div className="card">
                            <h3>Earn Money</h3>
                            <p>Get paid for your work and start building your financial future. It's a win-win situation.</p>
                        </div>
                    </div>
                </section>
                <section className="section">
                    <h2>Success Stories</h2>
                    <div className="grid">
                        <div className="card">
                            <p>"Funngro helped me land my dream internship. The experience I gained was invaluable."</p>
                            <h4>- Jane Doe, 17</h4>
                        </div>
                        <div className="card">
                            <p>"I never thought I could earn money while still in high school. Funngro made it possible."</p>
                            <h4>- John Smith, 16</h4>
                        </div>
                    </div>
                </section>
                <section className="section">
                    <h2>Ready to Get Started?</h2>
                    <p>Create your Funngro profile today and start exploring exciting projects from top companies.</p>
                    <a href="#" className="btn">Get Started</a>
                </section>
            </div>
        </div>
    );
};

export default TeenPage;