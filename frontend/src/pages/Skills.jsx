
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";
import API_BASE_URL from "../api";

// Skill details
const SKILL_DETAILS = [
  { key: "java", name: "Java", icon: "☕" },
  { key: "python", name: "Python", icon: "🐍" },
  { key: "sqlSkill", name: "SQL", icon: "🗄️" },
  { key: "dsa", name: "Data Structures", icon: "🧩" },
  { key: "htmlCss", name: "HTML & CSS", icon: "🌐" },
  { key: "react", name: "React", icon: "⚛️" },
];

// Get skill level
const getSkillLevel = (score) => {
  if (score >= 80) return "Excellent";
  if (score >= 60) return "Good";
  if (score >= 40) return "Average";
  return "Beginner";
};

// Get progress bar class
const getSkillClass = (score) => {
  if (score >= 80) return "skill-excellent";
  if (score >= 60) return "skill-good";
  if (score >= 40) return "skill-average";
  return "skill-beginner";
};

function Skills() {
  const navigate = useNavigate();

  const [skills, setSkills] = useState(null);
  const [overallScore, setOverallScore] = useState(0);
  const [loading, setLoading] = useState(true);
  const [hasAssessment, setHasAssessment] = useState(false);
  const [message, setMessage] = useState("");

  // Load assessment-based skill scores
  useEffect(() => {
    const savedUser = localStorage.getItem("user");

    if (!savedUser) {
      navigate("/login");
      return;
    }

    let loggedInUser;

    try {
      loggedInUser = JSON.parse(savedUser);
    } catch {
      localStorage.removeItem("user");
      navigate("/login");
      return;
    }

    if (!loggedInUser?.email) {
      navigate("/login");
      return;
    }

    fetch(
      `${API_BASE_URL}/api/skills/${encodeURIComponent(
        loggedInUser.email
      )}`
    )
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch skills");
        }

        return response.json();
      })
      .then((data) => {
        if (!data) {
          setHasAssessment(false);
          setSkills(null);
          setOverallScore(0);
          return;
        }

        const loadedSkills = {
          java: Number(data.java) || 0,
          python: Number(data.python) || 0,
          sqlSkill: Number(data.sqlSkill) || 0,
          dsa: Number(data.dsa) || 0,
          htmlCss: Number(data.htmlCss) || 0,

          // React questions are not included in the current assessment yet.
          react: null,
        };

        setSkills(loadedSkills);
        setHasAssessment(true);

        // Calculate average using only assessed skills
        const assessedScores = [
          loadedSkills.java,
          loadedSkills.python,
          loadedSkills.sqlSkill,
          loadedSkills.dsa,
          loadedSkills.htmlCss,
        ];

        const total = assessedScores.reduce(
          (sum, score) => sum + score,
          0
        );

        setOverallScore(
          Math.round(total / assessedScores.length)
        );
      })
      .catch((error) => {
        console.error("Failed to load skills:", error);
        setMessage("Unable to load your skills. Please try again.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [navigate]);

  // Loading screen
  if (loading) {
    return (
      <div className="skills-page">
        <div className="loading-card">
          <div className="loading-spinner">⏳</div>
          <h2>Loading your skills...</h2>
          <p>Please wait while we fetch your skill data.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="skills-page">
      {/* Header */}
      <div className="skills-header">
        <button
          className="skills-back-button"
          onClick={() => navigate("/dashboard")}
        >
          ← Back to Dashboard
        </button>

        <h1>💻 My Skills</h1>

        <p>
          Your technical skill scores are automatically updated
          based on your assessment performance.
        </p>
      </div>

      {hasAssessment && skills ? (
        <>
          {/* Overall Score */}
          <div className="skills-overall-card">
            <div className="overall-icon">🎯</div>

            <div className="overall-content">
              <h2>Overall Skills Score</h2>

              <div className="overall-score">
                {overallScore}%
              </div>

              <p>{getSkillLevel(overallScore)}</p>
            </div>
          </div>

          {/* Skill Cards */}
          <div className="skills-grid">
            {SKILL_DETAILS.map((skill) => {
              const score = skills[skill.key];

              return (
                <div className="skill-card" key={skill.key}>
                  <div className="skill-card-header">
                    <div className="skill-name">
                      <span className="skill-icon">
                        {skill.icon}
                      </span>

                      <h3>{skill.name}</h3>
                    </div>

                    <div className="skill-score">
                      {score === null ? "Not Assessed" : `${score}%`}
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="skill-progress-container">
                    <div
                      className={
                        score === null
                          ? "skill-progress"
                          : `skill-progress ${getSkillClass(score)}`
                      }
                      style={{
                        width: `${score ?? 0}%`,
                      }}
                    />
                  </div>

                  {/* Skill Level */}
                  <div className="skill-card-footer">
                    <span>
                      {score === null
                        ? "Not Assessed Yet"
                        : getSkillLevel(score)}
                    </span>

                    <span>0 - 100</span>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="skills-message">
            Complete another assessment to update your skill scores.
          </p>
        </>
      ) : (
        <div className="loading-card">
          <div className="loading-spinner">📝</div>
          <h2>Not Assessed Yet</h2>
          <p>
            Complete your technical assessment to see your
            skill-wise scores here.
          </p>

          <button
            className="skills-dashboard-button"
            onClick={() => navigate("/assessment")}
          >
            Take Assessment
          </button>
        </div>
      )}

      {message && (
        <div className="skills-message" role="status">
          {message}
        </div>
      )}
    </div>
  );
}

export default Skills;
