import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const BASE_URL = 'http://localhost:5000';

function Profile({ setUserProfile }) {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        name: '',
        ageGroup: '26-35',
        occupation: 'Salaried',
        monthlyIncome: '',
        pmjdy: 'no',
        existingLoan: 'no',
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = e => setForm({...form, [e.target.name]: e.target.value });

    const handleSubmit = async e => {
        e.preventDefault();
        if (!form.name || !form.monthlyIncome) {
            setError('Please fill in all required fields.');
            return;
        }
        setLoading(true);
        setError('');
        try {
            const res = await fetch(`${BASE_URL}/api/profile`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form),
            });
            const data = await res.json();
            if (data.success) {
                setUserProfile(data.profile);
                navigate('/dashboard');
            }
        } catch {
            setUserProfile({...form, id: Date.now() });
            navigate('/dashboard');
        }
        setLoading(false);
    };

    return ( <
        div className = "profile-page" >

        <
        div className = "profile-hero" >
        <
        div className = "hero-badge" > 🌸FinSakhi— Women 's Financial Empowerment</div> <
        h1 className = "hero-title" > Financial Freedom
        for Every Woman < /h1> <
        p className = "hero-sub" > Know your rights.Access your loans.Build your future. < /p>

        <
        div className = "hero-schemes" > {
            ['PMJDY', 'Mudra Yojana', 'Stand-Up India', 'PMJJBY', 'DAY-NRLM', 'Sukanya'].map(s => ( <
                span key = { s }
                className = "scheme-badge" > { s } < /span>
            ))
        } <
        /div>

        <
        div className = "hero-empowerment-strip" >
        <
        div className = "empowerment-stat" >
        <
        strong > 25 Cr + < /strong> <
        span > Women with PMJDY < /span> < /
        div > <
        div className = "empowerment-stat" >
        <
        strong > ₹10 L < /strong> <
        span > Max Mudra Loan < /span> < /
        div > <
        div className = "empowerment-stat" >
        <
        strong > 8 < /strong> <
        span > Regional Languages < /span> < /
        div > <
        div className = "empowerment-stat" >
        <
        strong > FREE < /strong> <
        span > Skill Training < /span> < /
        div > <
        /div> < /
        div >

        <
        div className = "profile-form-wrapper" >

        <
        div className = "profile-card" >
        <
        div className = "profile-card-header" >
        <
        h2 > Create Your Profile < /h2> <
        p > Tell us about yourself to get personalized scheme recommendations < /p> < /
        div >

        {
            error && ( <
                div className = "alert alert-danger"
                style = {
                    { margin: '0 22px 12px' }
                } > { error } <
                /div>
            )
        }

        <
        form onSubmit = { handleSubmit }
        className = "profile-form" >

        <
        div className = "form-group" >
        <
        label className = "form-label" > Your Name * < /label> <
        input type = "text"
        name = "name"
        value = { form.name }
        onChange = { handleChange }
        className = "form-input"
        placeholder = "Enter your full name"
        required /
        >
        <
        /div>

        <
        div className = "form-row" >
        <
        div className = "form-group" >
        <
        label className = "form-label" > Age Group < /label> <
        select name = "ageGroup"
        value = { form.ageGroup }
        onChange = { handleChange }
        className = "form-select" >
        <
        option value = "18-25" > 18 - 25 years < /option> <
        option value = "26-35" > 26 - 35 years < /option> <
        option value = "35-50" > 35 - 50 years < /option> <
        option value = "50+" > 50 + years < /option> < /
        select > <
        /div>

        <
        div className = "form-group" >
        <
        label className = "form-label" > Occupation < /label> <
        select name = "occupation"
        value = { form.occupation }
        onChange = { handleChange }
        className = "form-select" >
        <
        option value = "Student" > Student < /option> <
        option value = "Salaried" > Salaried < /option> <
        option value = "Self-employed" > Self - employed < /option> <
        option value = "Business" > Business Owner < /option> <
        option value = "Entrepreneur" > Entrepreneur < /option> <
        option value = "Farmer" > Farmer < /option> <
        option value = "Homemaker" > Homemaker < /option> < /
        select > <
        /div> < /
        div >

        <
        div className = "form-group" >
        <
        label className = "form-label" > Monthly Income(Rs.) * < /label> <
        input type = "number"
        name = "monthlyIncome"
        value = { form.monthlyIncome }
        onChange = { handleChange }
        className = "form-input"
        placeholder = "Enter monthly income in rupees"
        min = "0"
        required /
        >
        <
        /div>

        <
        div className = "form-row" >
        <
        div className = "form-group" >
        <
        label className = "form-label" > PMJDY Account ? < /label> <
        div className = "radio-group" > {
            ['yes', 'no'].map(val => ( <
                label key = { val }
                className = { `radio-card ${form.pmjdy === val ? 'selected' : ''}` } >
                <
                input type = "radio"
                name = "pmjdy"
                value = { val }
                checked = { form.pmjdy === val }
                onChange = { handleChange }
                /> <
                span > { val === 'yes' ? 'Yes' : 'No' } < /span> < /
                label >
            ))
        } <
        /div> < /
        div >

        <
        div className = "form-group" >
        <
        label className = "form-label" > Existing Loan ? < /label> <
        div className = "radio-group" > {
            ['yes', 'no'].map(val => ( <
                label key = { val }
                className = { `radio-card ${form.existingLoan === val ? 'selected' : ''}` } >
                <
                input type = "radio"
                name = "existingLoan"
                value = { val }
                checked = { form.existingLoan === val }
                onChange = { handleChange }
                /> <
                span > { val === 'yes' ? 'Yes' : 'No' } < /span> < /
                label >
            ))
        } <
        /div> < /
        div > <
        /div>

        <
        button type = "submit"
        className = "btn btn-primary btn-full"
        disabled = { loading } > { loading ? 'Saving...' : 'Begin My Financial Journey' } <
        /button>

        <
        /form> < /
        div >

        <
        div className = "profile-features" > {
            [
                { icon: '⭐', title: 'Smart Scheme Matcher', desc: 'Government schemes matched to your credit score with official apply links' },
                { icon: '📊', title: 'Credit Score Simulator', desc: 'Know your loan readiness and get improvement tips' },
                { icon: '💰', title: 'Micro-Loan Checker', desc: 'Check eligibility for Mudra and SHG loans instantly' },
                { icon: '🎯', title: 'Financial Goal Planner', desc: 'See how many months to reach your savings goal' },
                { icon: '🏛️', title: 'Scheme Finder', desc: 'Government schemes sorted by your occupation' },
                { icon: '🎤', title: 'Voice in 8 Languages', desc: 'Speak in Hindi, Tamil, Telugu, Kannada, Malayalam and more' },
            ].map(f => ( <
                div key = { f.title }
                className = "feature-card" >
                <
                span className = "feature-icon" > { f.icon } < /span> <
                div >
                <
                strong > { f.title } < /strong> <
                p > { f.desc } < /p> < /
                div > <
                /div>
            ))
        } <
        /div>

        <
        /div> < /
        div >
    );
}

export default Profile;