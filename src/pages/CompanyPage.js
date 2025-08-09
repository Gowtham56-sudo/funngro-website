import React from 'react';

const CompanyPage = () => {
    return (
        <div>
            <header className="hero">
                <h1>Welcome to Funngro</h1>
                <p>Empowering the next generation of innovators</p>
            </header>
            <div className="container">
                <section className="section">
                    <h2>About Funngro</h2>
                    <p>Funngro is a platform that connects teenagers with real-world projects from top companies. Our mission is to provide young people with the skills and experience they need to succeed in the digital age.</p>
                </section>
                <section className="section">
                    <h2>Our Services</h2>
                    <div className="grid">
                        <div className="card">
                            <h3>For Companies</h3>
                            <p>Partner with us to access a pool of talented and motivated young people who can help you with your projects. From market research to social media marketing, our teens are ready to make a real impact.</p>
                        </div>
                        <div className="card">
                            <h3>For Teens</h3>
                            <p>Join Funngro to gain valuable skills, build your portfolio, and earn money by working on real projects from top companies. It's the perfect way to kickstart your career.</p>
                        </div>
                    </div>
                </section>
                <section className="section">
                    <h2>Partner with Us</h2>
                    <p>Are you a company looking to tap into the power of the next generation? Contact us to learn more about how you can partner with Funngro and make a difference.</p>
                    <a href="mailto:partners@funngro.com" className="btn">Contact Us</a>
                </section>
            </div>
        </div>
    );
};

export default CompanyPage;