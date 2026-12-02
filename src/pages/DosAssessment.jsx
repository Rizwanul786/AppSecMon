
import React, { useState } from "react";
import "./DosAssessment.css";
import ScannerSidebar from "../components/ScannerSidebar.jsx";

const API_URL = "http://127.0.0.1:8000/api/dos-assessment/scan";

const testOptions = [
    {
        value: "slowloris",
        label: "Slowloris",
        description: "Slow HTTP header resilience audit"
    },
    {
        value: "rate_limit",
        label: "HTTP Rate Limit / HTTP Flood",
        description: "Observe HTTP throttling responses"
    },
    // {
    //     value: "connection_timeout",
    //     label: "Connection Timeout",
    //     description: "Check TCP connection timeout"
    // },
    // {
    //     value: "payload_limits",
    //     label: "HTTP Payload Limits",
    //     description: "Review request-size restrictions"
    // }
];

export default function DosAssessment() {

    const [targetUrl, setTargetUrl] = useState("");
    const [selectedTests, setSelectedTests] = useState([]);
    const [workers, setWorkers] = useState(5);
    const [maxRequests, setMaxRequests] = useState(50);
    const [authorized, setAuthorized] = useState(false);
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [loading, setLoading] = useState(false);
    const [results, setResults] = useState([]);
    const [error, setError] = useState("");

    const toggleTest = (value) => {

        setSelectedTests(prev =>
            prev.includes(value)
                ? prev.filter(item => item !== value)
                : [...prev, value]
        );
    };

    const startAssessment = async () => {

        setError("");
        setResults([]);

        if (!targetUrl.trim()) {
            setError("Please enter target URL");
            return;
        }

        if (selectedTests.length === 0) {
            setError("Please select at least one test");
            return;
        }

        if (!authorized) {
            setError("Please confirm target authorization");
            return;
        }

        setLoading(true);

        try {

            const allResults = [];

            for (const test of selectedTests) {

                const response = await fetch(API_URL, {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        target_url: targetUrl,
                        test_type: test,
                        workers: Number(workers),
                        max_requests: Number(maxRequests),
                        authorized: true
                    })
                });

                const data = await response.json();
                console.log("data==>",data)

                if (!response.ok) {
                    throw new Error(
                        data.detail || "Assessment failed"
                    );
                }

                allResults.push(data.result);

                setResults([...allResults]);
            }

        } catch (err) {

            setError(err.message);

        } finally {

            setLoading(false);

        }
    };

    return (

        <div className="dos-container">

                  <ScannerSidebar
                    open={sidebarOpen}
                    onToggle={() =>
                      setSidebarOpen(
                        previous => !previous
                      )
                    }
                  />

            <div className="dos-header">
                <div>
                    <h2>DoS Security Assessment</h2>
                    <p>
                        Assess HTTP connection handling and
                        server resilience.
                    </p>
                </div>

                <span className="dos-badge">
                    Authorized Testing
                </span>
            </div>

            {/* Target URL */}

            <div className="dos-card">

                <label style={{color:"white"}}>Target URL</label>

                <input
                    type="url"
                    placeholder="https://example.com"
                    value={targetUrl}
                    onChange={e => setTargetUrl(e.target.value)}
                />

            </div>

            {/* Test Selection */}

            <div className="dos-card">

                <h3>Select Security Tests</h3>

                <div className="dos-options">

                    {testOptions.map(test => (

                        <label
                            className={`dos-option ${
                                selectedTests.includes(test.value)
                                    ? "selected"
                                    : ""
                            }`}
                            key={test.value}
                        >

                            <input
                                type="checkbox"
                                checked={selectedTests.includes(test.value)}
                                onChange={() => toggleTest(test.value)}
                            />

                            <div>
                                <strong style={{color:"white"}}>{test.label}</strong>
                                <p>{test.description}</p>
                            </div>

                        </label>

                    ))}

                </div>

            </div>

            {/* Configuration */}

            <div className="dos-card">

                <h3>Configuration</h3>

                <div className="dos-config">


                    <div>
                        <label style={{color:"white"}}>Maximum HTTP Requests</label>

                        <input
                            type="number"
                            min="1"
                            max="100"
                            value={maxRequests}
                            onChange={e => setMaxRequests(e.target.value)}
                        />
                    </div>
                    <div>
                        <label style={{color:"white"}}>Maximum Workers</label>

                        <input
                            type="number"
                            min="1"
                            max="5"
                            value={workers}
                            onChange={e => setWorkers(e.target.value)}
                        />
                    </div>

                </div>

            </div>

            {/* Authorization */}

            <div className="dos-authorization">

                <input
                    type="checkbox"
                    checked={authorized}
                    onChange={e => setAuthorized(e.target.checked)}
                />

                <span style={{color:"white"}}>
                    I confirm that I own or have explicit
                    authorization to assess this target.
                </span>

            </div>

            {/* Start Button */}

            <button
                className="dos-start-btn"
                onClick={startAssessment}
                disabled={loading}
            >

                {loading
                    ? "Assessment Running..."
                    : "Start Security Assessment"}

            </button>
            {error && (
                <div className="dos-error">
                    {error}
                </div>
            )}

            {/* Results */}
            <hr/>
            {results.length > 0 && (
                
                <div className="dos-card dos-results">

                    <h3>Assessment Results</h3>

                    {results.map((result, index) => (

                        <div className="dos-result" key={index}>

                            <h4 className="dos-status">
                                Total Time : {result.total_time}
                            </h4>

                            <span className="dos-status">
                                Total Request Hit: {result.success}
                            </span>

                        </div>

                    ))}

                </div>

            )}

        </div>
    );
}
