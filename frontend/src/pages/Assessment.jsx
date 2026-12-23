
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API_BASE_URL from "../api";
import "../App.css";

const questions = [
  // JAVA - 3 BASIC + 2 MEDIUM
  {
    skill: "Java",
    difficulty: "Basic",
    question: "Which keyword is used to create an object in Java?",
    options: ["class", "new", "static", "this"],
    answer: "new",
    explanation: "The new keyword creates an object of a class."
  },
  {
    skill: "Java",
    difficulty: "Basic",
    question: "Which method is the entry point of a Java application?",
    options: ["start()", "run()", "main()", "execute()"],
    answer: "main()",
    explanation: "The main() method is the starting point of a Java application."
  },
  {
    skill: "Java",
    difficulty: "Basic",
    question: "Which data type is used to store true or false?",
    options: ["int", "String", "boolean", "char"],
    answer: "boolean",
    explanation: "The boolean data type stores either true or false."
  },
  {
    skill: "Java",
    difficulty: "Medium",
    question: "What will be the output?",
    code: `int x = 5;
System.out.println(x++ + ++x);`,
    options: ["11", "12", "10", "Compilation Error"],
    answer: "12",
    explanation: "x++ returns 5 and increments x to 6. ++x increments it to 7. So 5 + 7 = 12."
  },
  {
    skill: "Java",
    difficulty: "Medium",
    question: "Which collection stores unique elements without guaranteeing insertion order?",
    options: ["ArrayList", "HashSet", "LinkedList", "Stack"],
    answer: "HashSet",
    explanation: "HashSet stores unique elements and does not guarantee insertion order."
  },

  // PYTHON - 3 BASIC + 2 MEDIUM
  {
    skill: "Python",
    difficulty: "Basic",
    question: "Which symbol is used for comments in Python?",
    options: ["//", "#", "/*", "--"],
    answer: "#",
    explanation: "The # symbol is used to write single-line comments in Python."
  },
  {
    skill: "Python",
    difficulty: "Basic",
    question: "Which function is used to display output in Python?",
    options: ["echo()", "display()", "print()", "show()"],
    answer: "print()",
    explanation: "The print() function displays output in Python."
  },
  {
    skill: "Python",
    difficulty: "Basic",
    question: "Which data type stores multiple values in an ordered and changeable collection?",
    options: ["Tuple", "List", "Integer", "Boolean"],
    answer: "List",
    explanation: "A Python list stores multiple values and can be modified."
  },
  {
    skill: "Python",
    difficulty: "Medium",
    question: "What will be printed?",
    code: `numbers = [10, 20, 30]
print(numbers[1:])`,
    options: ["[10, 20]", "[20, 30]", "[10, 20, 30]", "[30]"],
    answer: "[20, 30]",
    explanation: "The slice starts at index 1 and includes all remaining elements."
  },
  {
    skill: "Python",
    difficulty: "Medium",
    question: "What is the difference between a list and a tuple?",
    options: [
      "Lists are immutable and tuples are mutable",
      "Lists are mutable and tuples are immutable",
      "Both are immutable",
      "Tuples store only numbers"
    ],
    answer: "Lists are mutable and tuples are immutable",
    explanation: "Lists can be modified after creation, whereas tuples cannot be modified."
  },

  // SQL - 3 BASIC + 2 MEDIUM
  {
    skill: "SQL",
    difficulty: "Basic",
    question: "Which SQL command is used to retrieve data from a table?",
    options: ["INSERT", "UPDATE", "SELECT", "DELETE"],
    answer: "SELECT",
    explanation: "SELECT is used to retrieve data from database tables."
  },
  {
    skill: "SQL",
    difficulty: "Basic",
    question: "Which clause is used to filter records?",
    options: ["ORDER BY", "WHERE", "GROUP BY", "JOIN"],
    answer: "WHERE",
    explanation: "WHERE filters records based on a specified condition."
  },
  {
    skill: "SQL",
    difficulty: "Basic",
    question: "Which key uniquely identifies each record in a table?",
    options: ["Foreign Key", "Primary Key", "Duplicate Key", "Default Key"],
    answer: "Primary Key",
    explanation: "A Primary Key uniquely identifies each row in a table."
  },
  {
    skill: "SQL",
    difficulty: "Medium",
    question: "Which query finds departments having more than 5 employees?",
    options: [
      "SELECT department FROM Employee WHERE COUNT(*) > 5 GROUP BY department;",
      "SELECT department FROM Employee GROUP BY department HAVING COUNT(*) > 5;",
      "SELECT department FROM Employee ORDER BY COUNT(*) > 5;",
      "SELECT COUNT(department) FROM Employee WHERE COUNT(*) > 5;"
    ],
    answer: "SELECT department FROM Employee GROUP BY department HAVING COUNT(*) > 5;",
    explanation: "GROUP BY creates groups and HAVING filters groups using aggregate conditions."
  },
  {
    skill: "SQL",
    difficulty: "Medium",
    question: "What is the purpose of LEFT JOIN?",
    options: [
      "Returns only matching records",
      "Returns all left-table rows and matching right-table rows",
      "Returns only right-table rows",
      "Deletes unmatched rows"
    ],
    answer: "Returns all left-table rows and matching right-table rows",
    explanation: "LEFT JOIN preserves all left-table rows. Unmatched right-side values become NULL."
  },

  // DATA STRUCTURES - 3 BASIC + 2 MEDIUM
  {
    skill: "DSA",
    difficulty: "Basic",
    question: "Which data structure follows Last In First Out (LIFO)?",
    options: ["Queue", "Stack", "Array", "Linked List"],
    answer: "Stack",
    explanation: "Stack follows LIFO: the last inserted element is removed first."
  },
  {
    skill: "DSA",
    difficulty: "Basic",
    question: "Which data structure follows First In First Out (FIFO)?",
    options: ["Stack", "Tree", "Queue", "Graph"],
    answer: "Queue",
    explanation: "Queue follows FIFO: the first inserted element is removed first."
  },
  {
    skill: "DSA",
    difficulty: "Basic",
    question: "What is the index of the first element in a Java array?",
    options: ["0", "1", "-1", "2"],
    answer: "0",
    explanation: "Java arrays use zero-based indexing."
  },
  {
    skill: "DSA",
    difficulty: "Medium",
    question: "What is the search time complexity of a balanced Binary Search Tree?",
    options: ["O(1)", "O(log n)", "O(n²)", "O(n log n)"],
    answer: "O(log n)",
    explanation: "A balanced BST reduces the search space at every level."
  },
  {
    skill: "DSA",
    difficulty: "Medium",
    question: "Which data structure is used to check balanced brackets?",
    options: ["Queue", "Stack", "Graph", "Array only"],
    answer: "Stack",
    explanation: "A stack follows Last In First Out, which is useful for matching brackets."
  },

  // HTML & CSS - 3 BASIC + 2 MEDIUM
  {
    skill: "HTML & CSS",
    difficulty: "Basic",
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyper Transfer Main Language",
      "Home Tool Markup Language"
    ],
    answer: "Hyper Text Markup Language",
    explanation: "HTML stands for Hyper Text Markup Language."
  },
  {
    skill: "HTML & CSS",
    difficulty: "Basic",
    question: "Which HTML tag is used to create a hyperlink?",
    options: ["<p>", "<a>", "<h1>", "<img>"],
    answer: "<a>",
    explanation: "The anchor tag <a> is used to create hyperlinks."
  },
  {
    skill: "HTML & CSS",
    difficulty: "Basic",
    question: "Which CSS property changes the text color?",
    options: ["background-color", "font-size", "color", "margin"],
    answer: "color",
    explanation: "The color property changes the text color."
  },
  {
    skill: "HTML & CSS",
    difficulty: "Medium",
    question: "In Flexbox, which property aligns items along the cross axis?",
    options: ["justify-content", "align-items", "flex-direction", "order"],
    answer: "align-items",
    explanation: "align-items controls alignment along the cross axis."
  },
  {
    skill: "HTML & CSS",
    difficulty: "Medium",
    question: "Which CSS property creates space inside an element, between content and border?",
    options: ["margin", "padding", "border-spacing", "outline"],
    answer: "padding",
    explanation: "Padding creates internal space between content and the element's border."
  },

  // REACT - 3 BASIC + 2 MEDIUM
  {
    skill: "React",
    difficulty: "Basic",
    question: "What is React?",
    options: [
      "A database",
      "A JavaScript library for building user interfaces",
      "A programming language",
      "An operating system"
    ],
    answer: "A JavaScript library for building user interfaces",
    explanation: "React is a JavaScript library used to build user interfaces."
  },
  {
    skill: "React",
    difficulty: "Basic",
    question: "Which syntax is commonly used to write HTML-like elements in React?",
    options: ["SQL", "JSX", "XML only", "CSS"],
    answer: "JSX",
    explanation: "JSX allows developers to write HTML-like syntax inside JavaScript."
  },
  {
    skill: "React",
    difficulty: "Basic",
    question: "Which hook is used to manage state in a functional component?",
    options: ["useEffect", "useState", "useNavigate", "useRef"],
    answer: "useState",
    explanation: "useState is a React hook used to add state to functional components."
  },
  {
    skill: "React",
    difficulty: "Medium",
    question: "What is the purpose of useEffect in React?",
    options: [
      "To create CSS styles",
      "To handle side effects in components",
      "To create database tables",
      "To define HTML elements"
    ],
    answer: "To handle side effects in components",
    explanation: "useEffect is used for side effects such as fetching data and subscriptions."
  },
  {
    skill: "React",
    difficulty: "Medium",
    question: "Why are keys used when rendering lists in React?",
    options: [
      "To change CSS",
      "To identify elements uniquely between renders",
      "To store passwords",
      "To create routes"
    ],
    answer: "To identify elements uniquely between renders",
    explanation: "Keys help React identify which list items have changed, been added, or removed."
  }
];

// Map the six existing skills to StudentSkill fields
const skillFieldMap = {
  "Java": "java",
  "Python": "python",
  "SQL": "sqlSkill",
  "DSA": "dsa",
  "HTML & CSS": "htmlCss",
  "React": "react"
};

function Assessment() {
  const navigate = useNavigate();

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [completed, setCompleted] = useState(false);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const question = questions[currentQuestion];
  const selectedAnswer = answers[currentQuestion] || "";

  const correctCount = questions.filter(
    (q, index) => answers[index] === q.answer
  ).length;

  const wrongCount = questions.length - correctCount;

  const calculateSkillScores = () => {
    const results = {};

    Object.entries(skillFieldMap).forEach(([skillName, fieldName]) => {
      const skillQuestions = questions.filter(
        (q) => q.skill === skillName
      );

      const correct = skillQuestions.filter((q) => {
        const index = questions.indexOf(q);
        return answers[index] === q.answer;
      }).length;

      results[fieldName] = Math.round(
        (correct / skillQuestions.length) * 100
      );
    });

    return results;
  };

  const handleAnswer = (option) => {
    setAnswers((previous) => ({
      ...previous,
      [currentQuestion]: option
    }));
    setMessage("");
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((previous) => previous - 1);
      setMessage("");
    }
  };

  const handleNext = () => {
    if (!selectedAnswer) {
      setMessage("Please select an answer before continuing.");
      return;
    }

    setCurrentQuestion((previous) => previous + 1);
    setMessage("");
  };

  const handleFinish = async () => {
    if (!selectedAnswer) {
      setMessage("Please select an answer before finishing.");
      return;
    }

    const finalCorrect = questions.filter(
      (q, index) => answers[index] === q.answer
    ).length;

    const finalScore = Math.round(
      (finalCorrect / questions.length) * 100
    );

    const skillScores = calculateSkillScores();

    setScore(finalScore);
    setLoading(true);
    setMessage("");

    try {
      const savedUser = localStorage.getItem("user");

      if (!savedUser) {
        navigate("/login");
        return;
      }

      const user = JSON.parse(savedUser);

      if (!user?.email) {
        setMessage("User email not found. Please log in again.");
        return;
      }

      const response = await fetch(
        `${API_BASE_URL}/api/assessment`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email: user.email,
            score: finalScore,
            skillScores
          })
        }
      );

      if (!response.ok) {
        throw new Error("Failed to save assessment score.");
      }

      const data = await response.json();

      if (data.status !== "success") {
        throw new Error("Backend did not confirm score saving.");
      }

      localStorage.setItem(
        `assessmentScore_${user.email}`,
        finalScore.toString()
      );

      localStorage.setItem(
        "assessmentScore",
        finalScore.toString()
      );

      setCompleted(true);
      setMessage("Assessment completed successfully!");
    } catch (error) {
      console.error("Assessment save error:", error);
      setMessage(
        "Unable to save your assessment. Please check your backend connection and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const skillDisplayNames = {
    java: "Java",
    python: "Python",
    sqlSkill: "SQL",
    dsa: "Data Structures",
    htmlCss: "HTML & CSS",
    react: "React"
  };

  return (
    <div className="assessment-page">
      <div className="assessment-card">
        <h1>Placement Assessment</h1>

        {!completed ? (
          <>
            <p className="assessment-progress">
              Question {currentQuestion + 1} of {questions.length}
            </p>

            <p className="assessment-skill">
              Skill: {question.skill} | {question.difficulty} Level
            </p>

            <div className="assessment-progress-track">
              <div
                className="assessment-progress-fill"
                style={{
                  width: `${((currentQuestion + 1) / questions.length) * 100}%`
                }}
              />
            </div>

            <h2>{question.question}</h2>

            {question.code && (
              <pre className="assessment-code">
                <code>{question.code}</code>
              </pre>
            )}

            <div className="assessment-options">
              {question.options.map((option, index) => (
                <button
                  key={index}
                  type="button"
                  className={
                    selectedAnswer === option ? "selected-option" : ""
                  }
                  onClick={() => handleAnswer(option)}
                  disabled={loading}
                >
                  {String.fromCharCode(65 + index)}. {option}
                </button>
              ))}
            </div>

            <div className="assessment-navigation">
              <button
                type="button"
                className="assessment-previous-btn"
                onClick={handlePrevious}
                disabled={currentQuestion === 0 || loading}
              >
                ← Previous
              </button>

              {currentQuestion === questions.length - 1 ? (
                <button
                  type="button"
                  className="assessment-next-btn"
                  onClick={handleFinish}
                  disabled={loading}
                >
                  {loading ? "Saving..." : "Finish Assessment"}
                </button>
              ) : (
                <button
                  type="button"
                  className="assessment-next-btn"
                  onClick={handleNext}
                  disabled={loading}
                >
                  Next →
                </button>
              )}
            </div>

            {message && (
              <div className="assessment-feedback" role="status">
                {message}
              </div>
            )}
          </>
        ) : (
          <div className="assessment-result">
            <div className="assessment-success-icon">🎉</div>
            <h2>Assessment Completed!</h2>
            <div className="assessment-score">{score}%</div>
            <p>Your final assessment performance</p>

            <div className="assessment-result-stats">
              <div>
                <h3>{questions.length}</h3>
                <p>Total Questions</p>
              </div>
              <div>
                <h3>{correctCount}</h3>
                <p>Correct Answers</p>
              </div>
              <div>
                <h3>{wrongCount}</h3>
                <p>Wrong Answers</p>
              </div>
            </div>

            <h2>Skill-wise Performance</h2>

            <div className="assessment-result-stats">
              {Object.entries(calculateSkillScores()).map(([key, value]) => (
                <div key={key}>
                  <h3>{value}%</h3>
                  <p>{skillDisplayNames[key]}</p>
                </div>
              ))}
            </div>

            <h2>Question-wise Performance</h2>

            <div className="assessment-review">
              {questions.map((q, index) => {
                const isCorrect = answers[index] === q.answer;

                return (
                  <div
                    key={index}
                    className={`assessment-review-item ${
                      isCorrect ? "review-correct" : "review-wrong"
                    }`}
                  >
                    <div className="assessment-review-heading">
                      <h3>Question {index + 1}</h3>
                      <span
                        className={
                          isCorrect ? "assessment-correct" : "assessment-wrong"
                        }
                      >
                        {isCorrect ? "✓ Correct" : "✗ Wrong"}
                      </span>
                    </div>

                    <p className="assessment-skill">
                      Skill: {q.skill} | {q.difficulty}
                    </p>

                    <p>{q.question}</p>

                    {q.code && (
                      <pre className="assessment-code">
                        <code>{q.code}</code>
                      </pre>
                    )}

                    <p>
                      <strong>Your Answer:</strong>{" "}
                      {answers[index] || "Not answered"}
                    </p>

                    {!isCorrect && (
                      <p className="assessment-correct-answer">
                        <strong>Correct Answer:</strong> {q.answer}
                      </p>
                    )}

                    <p className="assessment-explanation">
                      <strong>Explanation:</strong> {q.explanation}
                    </p>
                  </div>
                );
              })}
            </div>

            <button
              className="assessment-next-btn"
              onClick={() => navigate("/dashboard")}
            >
              Go to Dashboard →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Assessment;
