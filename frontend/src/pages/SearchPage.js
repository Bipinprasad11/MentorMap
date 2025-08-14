// src/pages/SearchPage.js
import React, { useState } from 'react';
import axios from 'axios';

function SearchPage() {
  const [domain, setDomain] = useState('');
  const [keywords, setKeywords] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!domain.trim()) {
      alert('Please enter a domain to search.');
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post('http://localhost:5000/api/search', {
        domain,
        keywords: keywords
          .split(',')
          .map((k) => k.trim())
          .filter((k) => k !== ''),
      });

      setResults(response.data.mentors);
    } catch (error) {
      console.error('Error searching mentors:', error);
      alert('Failed to fetch mentors.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial, sans-serif' }}>
      <h1>Veteran Talent Finder</h1>

      <div style={{ marginBottom: '1rem' }}>
        <label>Domain: </label>
        <input
          type="text"
          value={domain}
          onChange={(e) => setDomain(e.target.value)}
          placeholder="e.g. Cybersecurity"
        />
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <label>Keywords (optional, comma separated): </label>
        <input
          type="text"
          value={keywords}
          onChange={(e) => setKeywords(e.target.value)}
          placeholder="e.g. Python, Cloud Migration"
        />
      </div>

      <button onClick={handleSearch}>Search Mentors</button>

      {loading && <p>Searching...</p>}

      {results.length > 0 && (
        <div style={{ marginTop: '2rem' }}>
          <h2>Results:</h2>
          <ul>
            {results.map((mentor, index) => (
              <li key={index} style={{ marginBottom: '1rem' }}>
                <strong>{mentor.name}</strong> — {mentor.experience}
                <br />
                Location: {mentor.location}
                <br />
                Email: {mentor.email}
                <br />
                Confidence: {mentor.confidence}%
                <hr />
              </li>
            ))}
          </ul>
        </div>
      )}

      {!loading && results.length === 0 && (
        <p style={{ marginTop: '2rem' }}>No mentors found.</p>
      )}
    </div>
  );
}

export default SearchPage;

