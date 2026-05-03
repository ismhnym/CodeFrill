// JavaScript Handout - Independent Quiz Status System
// This file works independently without htmlhandout.js references

console.log('JavaScript Handout JS loaded - Independent Quiz System');

// ============================================
// JavaScript Quiz Database
// ============================================
const jsQuestions = [
  {
    question: "What does JavaScript stand for?",
    options: [
      "JavaScript is a markup language",
      "JavaScript is a programming language",
      "JavaScript is a styling language",
      "JavaScript is a database language"
    ],
    correct: 1,
    topic: "JavaScript Basics"
  },
  {
    question: "Which keyword is used to declare a variable in JavaScript?",
    options: ["var", "let", "const", "All of the above"],
    correct: 3,
    topic: "JavaScript Variables"
  },
  {
    question: "What is the correct way to write a comment in JavaScript?",
    options: ["<!-- comment -->", "// comment", "/* comment */", "Both B and C"],
    correct: 3,
    topic: "JavaScript Comments"
  },
  {
    question: "Which method is used to print output to the console?",
    options: ["console.log()", "print()", "echo()", "write()"],
    correct: 0,
    topic: "JavaScript Output"
  },
  {
    question: "What is the result of typeof null in JavaScript?",
    options: ["null", "undefined", "object", "string"],
    correct: 2,
    topic: "JavaScript Data Types"
  },
  {
    question: "Which operator is used for strict equality in JavaScript?",
    options: ["==", "===", "!=", "="],
    correct: 1,
    topic: "JavaScript Operators"
  },
  {
    question: "What is a function in JavaScript?",
    options: [
      "A data type",
      "A block of code designed to perform a particular task",
      "A variable",
      "An operator"
    ],
    correct: 1,
    topic: "JavaScript Functions"
  },
  {
    question: "Which loop is used to iterate over arrays in JavaScript?",
    options: ["for loop", "while loop", "for...of loop", "All of the above"],
    correct: 3,
    topic: "JavaScript Loops"
  },
  {
    question: "What is an array in JavaScript?",
    options: [
      "A single value",
      "A collection of values",
      "A function",
      "An object"
    ],
    correct: 1,
    topic: "JavaScript Arrays"
  },
  {
    question: "What is DOM in JavaScript?",
    options: [
      "Document Object Model",
      "Data Object Model",
      "Digital Ordinance Model",
      "Document Orientation Model"
    ],
    correct: 0,
    topic: "JavaScript DOM"
  }
];

// ============================================
// Independent Video Quiz Data for JavaScript
// ============================================
var jsVideoQuizData = {};

// Add JavaScript video quiz data - using modalVideo as the video ID
// Using questions from jsQuestions database
jsVideoQuizData['modalVideo'] = [
  {
    time: 30,
    question: jsQuestions[0].question,
    options: jsQuestions[0].options,
    correct: jsQuestions[0].correct
  },
  {
    time: 60,
    question: jsQuestions[1].question,
    options: jsQuestions[1].options,
    correct: jsQuestions[1].correct
  },
  {
    time: 90,
    question: jsQuestions[2].question,
    options: jsQuestions[2].options,
    correct: jsQuestions[2].correct
  },
  {
    time: 120,
    question: jsQuestions[3].question,
    options: jsQuestions[3].options,
    correct: jsQuestions[3].correct
  },
  {
    time: 150,
    question: jsQuestions[4].question,
    options: jsQuestions[4].options,
    correct: jsQuestions[4].correct
  },
  {
    time: 180,
    question: jsQuestions[5].question,
    options: jsQuestions[5].options,
    correct: jsQuestions[5].correct
  },
  {
    time: 210,
    question: jsQuestions[6].question,
    options: jsQuestions[6].options,
    correct: jsQuestions[6].correct
  },
  {
    time: 240,
    question: jsQuestions[7].question,
    options: jsQuestions[7].options,
    correct: jsQuestions[7].correct
  },
  {
    time: 270,
    question: jsQuestions[8].question,
    options: jsQuestions[8].options,
    correct: jsQuestions[8].correct
  },
  {
    time: 300,
    question: jsQuestions[9].question,
    options: jsQuestions[9].options,
    correct: jsQuestions[9].correct
  }
];

// ============================================
// Independent Quiz State Management
// ============================================

// Track answered quizzes for JavaScript video: { videoId: [index1, index2, ...] }
var jsAnsweredQuizzes = {};
jsAnsweredQuizzes['modalVideo'] = [];

// Track quiz results: { videoId: { index: { answered: boolean, correct: boolean } } }
var jsQuizResults = {};
jsQuizResults['modalVideo'] = {};

// Current quiz state
var jsCurrentVideo = null;
var jsCurrentQuizIndex = 0;
var jsCurrentQuizData = null;

// ============================================
// Independent LocalStorage Functions
// ============================================

// Load saved quiz progress from localStorage (JavaScript-specific)
function jsLoadQuizProgress() {
  var saved = localStorage.getItem('jshandout-discussion-quiz-progress');
  if (saved) {
    try {
      var data = JSON.parse(saved);
      jsAnsweredQuizzes = data.answeredQuizzes || {};
      jsQuizResults = data.quizResults || {};
    } catch (e) {
      console.log('Error loading quiz progress:', e);
      jsAnsweredQuizzes = {};
      jsQuizResults = {};
    }
  }
  
  // Ensure modalVideo (discussion video) is initialized
  if (!jsAnsweredQuizzes['modalVideo']) {
    jsAnsweredQuizzes['modalVideo'] = [];
  }
  if (!jsQuizResults['modalVideo']) {
    jsQuizResults['modalVideo'] = {};
  }
  if (!jsVideoQuizData['modalVideo']) {
    jsVideoQuizData['modalVideo'] = [];
  }
}

// Save quiz progress to localStorage (JavaScript-specific)
function jsSaveQuizProgress() {
  var data = {
    answeredQuizzes: jsAnsweredQuizzes,
    quizResults: jsQuizResults
  };
  localStorage.setItem('jshandout-discussion-quiz-progress', JSON.stringify(data));
  
  // Update profile quiz results with current score
  jsUpdateProfileQuizResults();
}

// Update the user profile's quizResults with JavaScript quiz score (when video completed)
function jsUpdateProfileQuizResults() {
  // Determine current video ID (typically 'modalVideo')
  const videoId = jsCurrentVideo ? jsCurrentVideo.id : 'modalVideo';
  const videoQuizzes = jsVideoQuizData[videoId] || [];
  if (videoQuizzes.length === 0) return;

  // Check if all quizzes for this video are answered
  const answeredIndices = jsAnsweredQuizzes[videoId] || [];
  const allAnswered = videoQuizzes.every((_, idx) => answeredIndices.includes(idx));
  if (!allAnswered) return; // Only save when video's quizzes are all answered

  // Calculate score: percentage of correct answers out of total quizzes
  let correctCount = 0;
  videoQuizzes.forEach((quiz, idx) => {
    const result = jsQuizResults[videoId] ? jsQuizResults[videoId][idx] : null;
    if (result && result.correct) correctCount++;
  });
  const score = Math.round((correctCount / videoQuizzes.length) * 100);

  // Get existing profile quiz results
  let profileQuizResults = JSON.parse(localStorage.getItem('quizResults') || '[]');

  // Avoid duplicate entry for the same video (by videoId + subject)
  const duplicateIndex = profileQuizResults.findIndex(e => e.videoId === videoId && e.subject === 'JavaScript');
  if (duplicateIndex !== -1) {
    // Update existing entry score (e.g., if retaking and improving)
    profileQuizResults[duplicateIndex].score = score;
    profileQuizResults[duplicateIndex].date = new Date().toISOString();
  } else {
    // Create new entry
    const newEntry = {
      date: new Date().toISOString(),
      score: score,
      hours: 0,
      subject: 'JavaScript',
      difficulty: 'intermediate',
      type: 'video-quiz',
      videoId: videoId
    };
    profileQuizResults.push(newEntry);
  }

  // Limit to last 50 entries
  if (profileQuizResults.length > 50) {
    profileQuizResults.splice(0, profileQuizResults.length - 50);
  }

  localStorage.setItem('quizResults', JSON.stringify(profileQuizResults));
  localStorage.setItem('refreshChart', 'true');

  if (typeof refreshProgressChart === 'function') {
    refreshProgressChart();
  }

  console.log('Profile quiz results updated - JavaScript video ' + videoId + ' score:', score + '%');
}
  
  
  // Only save if at least one quiz has been answered
  if (answeredCount === 0) return;
  
  // Calculate score percentage (based on all questions, answered or not - for overall skill)
  var score = Math.round((correctCount / totalQuizzes) * 100);
  
  // Get existing profile quiz results
  var profileQuizResults = JSON.parse(localStorage.getItem('quizResults') || '[]');
  
  // Check if there's an entry for JavaScript from today - replace it instead of creating duplicate
  var todayStr = new Date().toISOString().split('T')[0];
  var foundToday = false;
  for (var i = profileQuizResults.length - 1; i >= 0; i--) {
    var entry = profileQuizResults[i];
    if (entry.subject === 'JavaScript' && entry.date.startsWith(todayStr)) {
      entry.score = score;
      entry.date = new Date().toISOString(); // update timestamp
      foundToday = true;
      break;
    }
  }
  
  if (!foundToday) {
    // Create new entry
    var newEntry = {
      date: new Date().toISOString(),
      score: score,
      hours: 0, // Will be updated by activity tracker or other sources
      subject: 'JavaScript',
      difficulty: 'intermediate',
      type: 'video-quiz'
    };
    profileQuizResults.push(newEntry);
  }
  
  // Limit to last 50 entries to prevent bloat
  if (profileQuizResults.length > 50) {
    profileQuizResults = profileQuizResults.slice(-50);
  }
  
  localStorage.setItem('quizResults', JSON.stringify(profileQuizResults));
  
  // Notify that new quiz data is available for chart refresh
  localStorage.setItem('refreshChart', 'true');
  
  // Try to refresh chart if on profile page
  if (typeof refreshProgressChart === 'function') {
    refreshProgressChart();
  }
  
  console.log('Profile quiz results updated - JavaScript score:', score + '%');


// ============================================
// Independent Quiz Status Display
// ============================================

// Update quiz status display (JavaScript-specific)
function jsUpdateQuizStatus() {
  var quizStatusList = document.getElementById('jsQuizStatusList');
  var retakeQuizBtn = document.getElementById('jsRetakeQuizBtn');
  
  if (!quizStatusList) return;
  
  var statusHtml = '';
  var totalQuizzes = 0;
  var answeredCount = 0;
  var correctCount = 0;
  
  // JavaScript Introduction video quizzes
  var video1Quizzes = jsVideoQuizData['modalVideo'] || [];
  if (video1Quizzes.length > 0) {
    statusHtml += '<div class="video-quiz-status"><strong>JavaScript Introduction:</strong>';
    video1Quizzes.forEach(function(quiz, index) {
      totalQuizzes++;
      var isAnswered = jsAnsweredQuizzes['modalVideo'] && jsAnsweredQuizzes['modalVideo'].includes(index);
      var result = jsQuizResults['modalVideo'] ? jsQuizResults['modalVideo'][index] : null;
      var isCorrect = result && result.correct;
      
      if (isAnswered) {
        answeredCount++;
        if (isCorrect) correctCount++;
      }
      
      var statusIcon, statusClass, title;
      if (!isAnswered) {
        statusIcon = '○';
        statusClass = 'pending';
        title = 'Not answered yet';
      } else if (isCorrect) {
        statusIcon = '✓';
        statusClass = 'correct';
        title = 'Correct answer';
      } else {
        statusIcon = '✗';
        statusClass = 'incorrect';
        title = 'Wrong answer - click to retake';
      }
      
      statusHtml += '<span class="quiz-status-icon ' + statusClass + '" data-video="modalVideo" data-index="' + index + '" title="' + title + '">' + statusIcon + '</span>';
    });
    statusHtml += '</div>';
  }
  
  statusHtml += '<div class="quiz-summary">Total: ' + correctCount + '/' + totalQuizzes + ' correct (' + answeredCount + '/' + totalQuizzes + ' answered)</div>';
  quizStatusList.innerHTML = statusHtml;
  
  // Show retake button if any quizzes are answered
  if (retakeQuizBtn) {
    retakeQuizBtn.style.display = answeredCount > 0 ? 'inline-block' : 'none';
  }
  
  // Add click handlers to status icons
  document.querySelectorAll('.quiz-status-icon').forEach(function(icon) {
    var videoId = icon.getAttribute('data-video');
    var index = parseInt(icon.getAttribute('data-index'));
    var result = jsQuizResults[videoId] ? jsQuizResults[videoId][index] : null;
    var isAnswered = result && result.answered;
    
    if (isAnswered) {
      icon.style.cursor = 'pointer';
      icon.onclick = function() {
        jsRetakeQuiz(videoId, index);
      };
    } else {
      icon.style.cursor = 'not-allowed';
      icon.title = 'Answer this quiz in the video first';
      icon.onclick = null;
    }
  });
}

// Retake a specific quiz
function jsRetakeQuiz(videoId, index) {
  var quiz = jsVideoQuizData[videoId][index];
  if (!quiz) return;
  
  // Get the video element
  var video = document.getElementById(videoId);
  
  // Open quiz modal for the specific quiz
  var videoQuizModal = document.getElementById('videoQuizModal');
  var quizQuestion = document.getElementById('quizQuestion');
  var quizOptions = document.getElementById('quizOptions');
  var quizFeedback = document.getElementById('quizFeedback');
  var quizCountdown = document.getElementById('quizCountdown');
  var quizContent = document.getElementById('quizContent');
  
  if (!videoQuizModal) return;
  
  // Set current quiz state
  jsCurrentVideo = { id: videoId, element: video };
  jsCurrentQuizIndex = index;
  jsCurrentQuizData = quiz;
  
  // Hide countdown, show quiz content
  if (quizCountdown) quizCountdown.style.display = 'none';
  if (quizContent) quizContent.style.display = 'block';
  
  // Show modal
  videoQuizModal.style.display = 'flex';
  
  // Set question
  if (quizQuestion) {
    quizQuestion.textContent = 'Quiz at ' + Math.floor(quiz.time) + 's: ' + quiz.question;
  }
  
  // Clear and create options
  if (quizOptions) {
    quizOptions.innerHTML = '';
    
    quiz.options.forEach(function(option, i) {
      var btn = document.createElement('button');
      btn.textContent = option;
      btn.classList.add('quiz-option-btn');
      btn.style.display = 'block';
      btn.style.width = '100%';
      btn.style.margin = '10px 0';
      btn.style.padding = '12px';
      btn.style.textAlign = 'left';
      
      // Click handler to check answer
      btn.onclick = function() {
        var isCorrect = (i === quiz.correct);
        
        // Mark as answered with result
        if (!jsAnsweredQuizzes[jsCurrentVideo.id]) {
          jsAnsweredQuizzes[jsCurrentVideo.id] = [];
        }
        if (!jsAnsweredQuizzes[jsCurrentVideo.id].includes(jsCurrentQuizIndex)) {
          jsAnsweredQuizzes[jsCurrentVideo.id].push(jsCurrentQuizIndex);
        }
        
        // Track correct/incorrect
        if (!jsQuizResults[jsCurrentVideo.id]) {
          jsQuizResults[jsCurrentVideo.id] = {};
        }
        jsQuizResults[jsCurrentVideo.id][jsCurrentQuizIndex] = {
          answered: true,
          correct: isCorrect
        };
        
        jsSaveQuizProgress();
        
        // Show feedback
        if (quizFeedback) {
          if (isCorrect) {
            quizFeedback.textContent = '✓ Correct!';
            quizFeedback.className = 'quiz-feedback correct';
          } else {
            quizFeedback.textContent = '✗ Wrong! The correct answer is: ' + quiz.options[quiz.correct];
            quizFeedback.className = 'quiz-feedback incorrect';
          }
        }
        
        // Disable all options after answering
        var allBtns = quizOptions.querySelectorAll('button');
        allBtns.forEach(function(b) { b.disabled = true; });
        
        // Update status display
        jsUpdateQuizStatus();
      };
      
      quizOptions.appendChild(btn);
    });
  }
  
  // Reset feedback
  if (quizFeedback) {
    quizFeedback.textContent = '';
    quizFeedback.className = 'quiz-feedback';
  }
}

// ============================================
// Independent Quiz Modal Functions
// ============================================

// Show quiz content in the modal
function jsShowQuizContent() {
  var quizCountdown = document.getElementById('quizCountdown');
  var quizContent = document.getElementById('quizContent');
  var quizQuestion = document.getElementById('quizQuestion');
  var quizOptions = document.getElementById('quizOptions');
  var quizFeedback = document.getElementById('quizFeedback');
  var quizSubmitBtn = document.getElementById('quizSubmitBtn');
  
  var quiz = jsCurrentQuizData;
  var videoId = jsCurrentVideo.id;
  
  // Hide countdown, show quiz content
  if (quizCountdown) quizCountdown.style.display = 'none';
  if (quizContent) quizContent.style.display = 'block';
  
  // Set question and options - create buttons that the user must click
  if (quizQuestion) quizQuestion.textContent = 'Quiz at ' + Math.floor(quiz.time) + 's: ' + quiz.question;
  if (quizOptions) {
    quizOptions.innerHTML = '';
    
    quiz.options.forEach(function(option, i) {
      var btn = document.createElement('button');
      btn.textContent = option;
      btn.classList.add('quiz-option-btn');
      btn.style.display = 'block';
      btn.style.width = '100%';
      btn.style.margin = '10px 0';
      btn.style.padding = '12px';
      btn.style.textAlign = 'left';
      
      // Click handler to check answer when user selects an option
      btn.onclick = function() {
        var isCorrect = (i === quiz.correct);
        
        // Mark as answered with result
        if (!jsAnsweredQuizzes[videoId]) {
          jsAnsweredQuizzes[videoId] = [];
        }
        if (!jsAnsweredQuizzes[videoId].includes(jsCurrentQuizIndex)) {
          jsAnsweredQuizzes[videoId].push(jsCurrentQuizIndex);
        }
        
        // Track correct/incorrect
        if (!jsQuizResults[videoId]) {
          jsQuizResults[videoId] = {};
        }
        jsQuizResults[videoId][jsCurrentQuizIndex] = {
          answered: true,
          correct: isCorrect
        };
        
        jsSaveQuizProgress();
        
        // Show feedback
        if (quizFeedback) {
          if (isCorrect) {
            quizFeedback.textContent = '✓ Correct!';
            quizFeedback.className = 'quiz-feedback correct';
          } else {
            quizFeedback.textContent = '✗ Wrong! The correct answer is: ' + quiz.options[quiz.correct];
            quizFeedback.className = 'quiz-feedback incorrect';
          }
        }
        
        // Disable all options after answering
        var allBtns = quizOptions.querySelectorAll('button');
        allBtns.forEach(function(b) { b.disabled = true; });
        
        // Update status display
        jsUpdateQuizStatus();
        
        // Show submit button after answering
        var quizSubmitBtn = document.getElementById('quizSubmitBtn');
        if (quizSubmitBtn) {
          quizSubmitBtn.style.display = 'inline-block';
        }
        
        // If this was a skipped quiz, show next skipped quiz
        if (jsPendingSkippedQuizzes.length > 0) {
          setTimeout(function() {
            jsShowSkippedQuiz(jsPendingSkippedQuizzes[0].index);
          }, 1500);
        }
      };
      
      quizOptions.appendChild(btn);
    });
  }
  
  // Reset feedback and button - hide submit until answered
  if (quizFeedback) {
    quizFeedback.textContent = '';
    quizFeedback.className = 'quiz-feedback';
  }
  if (quizSubmitBtn) {
    quizSubmitBtn.textContent = 'Close Quiz';
    quizSubmitBtn.disabled = false;
    quizSubmitBtn.style.display = 'none'; // Hide until answered
    quizSubmitBtn.onclick = function() {
      var videoQuizModal = document.getElementById('videoQuizModal');
      if (videoQuizModal) videoQuizModal.style.display = 'none';
      
      // Resume video playback
      if (jsCurrentVideo && jsCurrentVideo.element) {
        jsCurrentVideo.element.play();
      }
    };
  }
}

// Initialize quiz status on page load
document.addEventListener('DOMContentLoaded', function() {
  // First load progress from localStorage
  jsLoadQuizProgress();
  
  // Ensure modalVideo is properly initialized for JavaScript discussion video
  if (!jsAnsweredQuizzes['modalVideo']) {
    jsAnsweredQuizzes['modalVideo'] = [];
  }
  if (!jsQuizResults['modalVideo']) {
    jsQuizResults['modalVideo'] = {};
  }
  if (!jsVideoQuizData['modalVideo']) {
    jsVideoQuizData['modalVideo'] = [];
  }
  
  // Update the quiz status display
  jsUpdateQuizStatus();
  
  // Set up the retake button click handler for JavaScript-specific behavior
  var retakeQuizBtn = document.getElementById('jsRetakeQuizBtn');
  if (retakeQuizBtn) {
    retakeQuizBtn.addEventListener('click', function() {
      // Clear JavaScript video quiz progress
      jsAnsweredQuizzes['modalVideo'] = [];
      jsQuizResults['modalVideo'] = {};
      
      // Save the cleared progress
      jsSaveQuizProgress();
      
      // Update the status display
      jsUpdateQuizStatus();
      
      // Reset video to beginning
      var firstVideo = document.getElementById('modalVideo');
      if (firstVideo) {
        firstVideo.currentTime = 0;
      }
    });
  }
  
  // ============================================
  // Video Modal - Show/Hide QuickNotes (matching htmlhandout.js)
  // ============================================
  
  // Get video and notes elements
  var modalVideo = document.getElementById('modalVideo');
  var videoNotesPanel = document.getElementById('videoNotesPanel');
  var toggleVideoNotes = document.getElementById('toggleVideoNotes');
  
  // Video thumbnail click handler to open modal and show quicknotes
  var videoThumbs = document.querySelectorAll('.video-thumb');
  var closeBtns = document.querySelectorAll('.close');
  
  videoThumbs.forEach(function(videoThumb) {
    videoThumb.addEventListener('click', function() {
      var modalId = videoThumb.getAttribute('data-modal');
      var videoModal = document.getElementById(modalId);
      if (videoModal) {
        videoModal.style.display = 'flex';
      }
      // Show the floating notes panel and toggle button when video is clicked
      if (videoNotesPanel) {
        videoNotesPanel.style.display = 'flex';
      }
      if (toggleVideoNotes) {
        toggleVideoNotes.style.display = 'flex';
      }
    });
  });
  
  // Close buttons - hide quicknotes when modal closes
  closeBtns.forEach(function(closeBtn) {
    closeBtn.addEventListener('click', function() {
      var modal = closeBtn.closest('.video-modal');
      if (modal) {
        modal.style.display = 'none';
        var modalVideo = modal.querySelector('video');
        if (modalVideo) {
          modalVideo.pause();
          modalVideo.currentTime = 0;
        }
      }
      // Hide the notes panel and toggle button when video modal closes
      if (toggleVideoNotes) {
        toggleVideoNotes.style.display = 'none';
      }
      if (videoNotesPanel) {
        videoNotesPanel.style.display = 'none';
      }
    });
  });
  
  // Close modal when clicking outside
  window.addEventListener('click', function(event) {
    if (event.target.classList.contains('video-modal')) {
      event.target.style.display = 'none';
      var modalVideo = event.target.querySelector('video');
      if (modalVideo) {
        modalVideo.pause();
        modalVideo.currentTime = 0;
      }
      // Hide the notes panel and toggle button when video modal closes
      if (toggleVideoNotes) {
        toggleVideoNotes.style.display = 'none';
      }
      if (videoNotesPanel) {
        videoNotesPanel.style.display = 'none';
      }
    }
  });
  
  // Toggle button for quicknotes (manual toggle)
  if (toggleVideoNotes && videoNotesPanel) {
    toggleVideoNotes.addEventListener('click', function() {
      if (videoNotesPanel) {
        videoNotesPanel.style.display = videoNotesPanel.style.display === 'none' ? 'flex' : 'none';
      }
    });
  }
  
  // Close button for video notes panel
  var closeVideoNotesBtn = document.getElementById('closeVideoNotes');
  if (closeVideoNotesBtn && videoNotesPanel) {
    closeVideoNotesBtn.addEventListener('click', function() {
      videoNotesPanel.style.display = 'none';
    });
  }
  
  // Close quiz modal button handler - require answer before closing
  var closeQuizModalBtn = document.getElementById('closeQuizModal');
  if (closeQuizModalBtn) {
    closeQuizModalBtn.addEventListener('click', function() {
      // Check if quiz has been answered
      var videoId = jsCurrentVideo ? jsCurrentVideo.id : null;
      var quizIndex = jsCurrentQuizIndex;
      var isAnswered = videoId && jsAnsweredQuizzes[videoId] && jsAnsweredQuizzes[videoId].includes(quizIndex);
      
      // If not answered and there are pending skipped quizzes, don't allow closing
      if (!isAnswered && jsPendingSkippedQuizzes.length > 0) {
        alert('Please answer the quiz before proceeding!');
        return;
      }
      
      // If normal quiz (not skipped), require answer
      if (!isAnswered && jsCurrentQuizData) {
        alert('Please answer the quiz before proceeding!');
        return;
      }
      
      var videoQuizModal = document.getElementById('videoQuizModal');
      if (videoQuizModal) videoQuizModal.style.display = 'none';
      
      // Clear countdown interval
      if (jsCountdownInterval) {
        clearInterval(jsCountdownInterval);
        jsCountdownInterval = null;
      }
      
      // Resume video playback
      if (jsCurrentVideo && jsCurrentVideo.element) {
        jsCurrentVideo.element.play();
      }
    });
  }
  
  // Skip countdown button handler
  var skipCountdownBtn = document.getElementById('skipCountdownBtn');
  if (skipCountdownBtn) {
    skipCountdownBtn.addEventListener('click', function() {
      // Clear countdown interval
      if (jsCountdownInterval) {
        clearInterval(jsCountdownInterval);
        jsCountdownInterval = null;
      }
      
      // Show quiz content immediately
      jsShowQuizContent();
    });
  }
  
  console.log('JavaScript Handout: Independent Quiz system initialized');
  console.log('Video quizzes available:', jsVideoQuizData['modalVideo'] ? jsVideoQuizData['modalVideo'].length : 0);
  
  // ============================================
  // Video Quiz Time Update Handler
  // ============================================
  
  // Initialize answered quizzes tracking for JavaScript
  Object.keys(jsVideoQuizData).forEach(function(videoId) {
    if (!jsAnsweredQuizzes[videoId]) {
      jsAnsweredQuizzes[videoId] = [];
    }
    if (!jsQuizResults[videoId]) {
      jsQuizResults[videoId] = {};
    }
  });
  
  // Get the modal video element
  var modalVideo = document.getElementById('modalVideo');
  
  if (modalVideo) {
    var jsPreviousTime = 0;
    
    // Add timeupdate listener to check for quizzes
    modalVideo.addEventListener('timeupdate', function() {
      jsCheckForQuiz(this);
      jsPreviousTime = this.currentTime;
    });
    
    // Handle seeking - check for skipped quizzes
    modalVideo.addEventListener('seeking', function() {
      var videoId = this.id;
      var currentTime = this.currentTime;
      var quizzes = jsVideoQuizData[videoId];
      
      if (!quizzes || quizzes.length === 0) return;
      
      // Find quizzes between previous time and current time (skipped quizzes)
      var skippedQuizzes = [];
      quizzes.forEach(function(quiz, index) {
        if (quiz.time > jsPreviousTime && quiz.time <= currentTime && !jsAnsweredQuizzes[videoId].includes(index)) {
          skippedQuizzes.push({ quiz: quiz, index: index });
        }
      });
      
      // If there are skipped quizzes, force user to answer them
      if (skippedQuizzes.length > 0) {
        jsPendingSkippedQuizzes = skippedQuizzes;
        jsCurrentVideo = { id: videoId, element: this };
        
        // Pause the video
        this.pause();
        
        // Show quiz modal for skipped quizzes
        var videoQuizModal = document.getElementById('videoQuizModal');
        var quizCountdown = document.getElementById('quizCountdown');
        var quizContent = document.getElementById('quizContent');
        
        if (videoQuizModal) videoQuizModal.style.display = 'flex';
        if (quizCountdown) quizCountdown.style.display = 'none';
        if (quizContent) quizContent.style.display = 'block';
        
        // Show first skipped quiz
        jsShowSkippedQuiz(0);
      }
    });
  }
});

// Track pending skipped quizzes
var jsPendingSkippedQuizzes = [];

// ============================================
// Check For Quiz Function
// ============================================

function jsCheckForQuiz(video) {
  var videoId = video.id;
  var currentTime = video.currentTime;
  var quizzes = jsVideoQuizData[videoId];
  
  if (!quizzes || quizzes.length === 0) return;
  
  // Check each quiz timestamp
  quizzes.forEach(function(quiz, index) {
    // Check if we're within 1 second of the quiz timestamp and haven't answered this quiz yet
    if (Math.abs(currentTime - quiz.time) < 1 && !jsAnsweredQuizzes[videoId].includes(index)) {
      jsShowQuiz(video, quiz, index);
    }
  });
}

// ============================================
// Show Quiz Function
// ============================================

function jsShowQuiz(video, quiz, index) {
  // Pause the video
  video.pause();
  jsCurrentVideo = { id: video.id, element: video };
  jsCurrentQuizIndex = index;
  jsCurrentQuizData = quiz;
  
  // Get modal elements
  var videoQuizModal = document.getElementById('videoQuizModal');
  var quizCountdown = document.getElementById('quizCountdown');
  var quizContent = document.getElementById('quizContent');
  var countdownTimer = document.getElementById('countdownTimer');
  var fullscreenWarning = document.getElementById('fullscreenWarning');
  
  // Show quiz modal
  if (videoQuizModal) videoQuizModal.style.display = 'flex';
  
  // Show countdown, hide quiz content
  if (quizCountdown) quizCountdown.style.display = 'block';
  if (quizContent) quizContent.style.display = 'none';
  
  // Show the floating notes panel so users can take notes during countdown
  var videoNotesPanel = document.getElementById('videoNotesPanel');
  if (videoNotesPanel) {
    videoNotesPanel.style.display = 'flex';
  }
  
  // Start 10-second countdown
  var timeLeft = 10;
  if (countdownTimer) countdownTimer.textContent = timeLeft;
  
  // Clear any existing interval
  if (jsCountdownInterval) clearInterval(jsCountdownInterval);
  
  jsCountdownInterval = setInterval(function() {
    timeLeft--;
    if (countdownTimer) countdownTimer.textContent = timeLeft;
    
    if (timeLeft <= 0) {
      clearInterval(jsCountdownInterval);
      jsCountdownInterval = null;
      // Show actual quiz
      jsShowQuizContent();
    }
  }, 1000);
}

// Countdown interval variable
var jsCountdownInterval = null;

// Show skipped quiz function
function jsShowSkippedQuiz(skippedIndex) {
  if (skippedIndex >= jsPendingSkippedQuizzes.length) {
    // All skipped quizzes answered, close modal
    var videoQuizModal = document.getElementById('videoQuizModal');
    if (videoQuizModal) videoQuizModal.style.display = 'none';
    jsPendingSkippedQuizzes = [];
    
    // Resume video if there's a current video
    if (jsCurrentVideo && jsCurrentVideo.element) {
      jsCurrentVideo.element.play();
    }
    return;
  }
  
  var skippedData = jsPendingSkippedQuizzes[skippedIndex];
  var quiz = skippedData.quiz;
  var index = skippedData.index;
  
  jsCurrentQuizIndex = index;
  jsCurrentQuizData = quiz;
  
  // Show the quiz content immediately (no countdown for skipped quizzes)
  var quizCountdown = document.getElementById('quizCountdown');
  var quizContent = document.getElementById('quizContent');
  var quizQuestion = document.getElementById('quizQuestion');
  
  if (quizCountdown) quizCountdown.style.display = 'none';
  if (quizContent) quizContent.style.display = 'block';
  if (quizQuestion) quizQuestion.textContent = 'Quiz at ' + Math.floor(quiz.time) + 's: ' + quiz.question;
  
  // Create quiz options
  var quizOptions = document.getElementById('quizOptions');
  var quizFeedback = document.getElementById('quizFeedback');
  var quizSubmitBtn = document.getElementById('quizSubmitBtn');
  
  if (quizOptions) {
    quizOptions.innerHTML = '';
    
    quiz.options.forEach(function(option, i) {
      var btn = document.createElement('button');
      btn.textContent = option;
      btn.classList.add('quiz-option-btn');
      btn.style.display = 'block';
      btn.style.width = '100%';
      btn.style.margin = '10px 0';
      btn.style.padding = '12px';
      btn.style.textAlign = 'left';
      
      // Click handler to check answer
      btn.onclick = function() {
        var isCorrect = (i === quiz.correct);
        var videoId = jsCurrentVideo.id;
        
        // Mark as answered with result
        if (!jsAnsweredQuizzes[videoId]) {
          jsAnsweredQuizzes[videoId] = [];
        }
        if (!jsAnsweredQuizzes[videoId].includes(jsCurrentQuizIndex)) {
          jsAnsweredQuizzes[videoId].push(jsCurrentQuizIndex);
        }
        
        // Track correct/incorrect
        if (!jsQuizResults[videoId]) {
          jsQuizResults[videoId] = {};
        }
        jsQuizResults[videoId][jsCurrentQuizIndex] = {
          answered: true,
          correct: isCorrect
        };
        
        jsSaveQuizProgress();
        
        // Show feedback
        if (quizFeedback) {
          if (isCorrect) {
            quizFeedback.textContent = '✓ Correct!';
            quizFeedback.className = 'quiz-feedback correct';
          } else {
            quizFeedback.textContent = '✗ Wrong! The correct answer is: ' + quiz.options[quiz.correct];
            quizFeedback.className = 'quiz-feedback incorrect';
          }
        }
        
        // Disable all options after answering
        var allBtns = quizOptions.querySelectorAll('button');
        allBtns.forEach(function(b) { b.disabled = true; });
        
        // Update status display
        jsUpdateQuizStatus();
        
        // Show next skipped quiz after a short delay
        setTimeout(function() {
          jsShowSkippedQuiz(skippedIndex + 1);
        }, 1500);
      };
      
      quizOptions.appendChild(btn);
    });
  }
  
  // Hide submit button for skipped quizzes (answer required to proceed)
  if (quizSubmitBtn) {
    quizSubmitBtn.style.display = 'none';
  }
  
  // Reset feedback
  if (quizFeedback) {
    quizFeedback.textContent = '';
    quizFeedback.className = 'quiz-feedback';
  }
}

// ============================================
// Export for external use (if needed)
// ============================================
window.jsQuizSystem = {
  videoQuizData: jsVideoQuizData,
  answeredQuizzes: jsAnsweredQuizzes,
  quizResults: jsQuizResults,
  loadQuizProgress: jsLoadQuizProgress,
  saveQuizProgress: jsSaveQuizProgress,
  updateQuizStatus: jsUpdateQuizStatus,
  retakeQuiz: jsRetakeQuiz,
  showQuizContent: jsShowQuizContent
};

// ============================================
// Section Navigation Functions
// ============================================

// Make showtext available globally for inline onclick handlers
window.showtext = function(id) {
  showText(id);
};


  function showText(id) {
    console.log('showText called with id:', id);
    if (id === 'module') {
// Hide test section
      const testSection = document.getElementById('test');
      if (testSection) testSection.classList.remove('visible');
      // Hide task section
      const taskSection = document.getElementById('task');
      if (taskSection) taskSection.style.display = 'none';
      // Hide notes toggle button
      const toggleVideoNotes = document.getElementById('toggleVideoNotes');
      if (toggleVideoNotes) toggleVideoNotes.style.display = 'none';
      // Show module and its topic
      const module = document.getElementById('module');
      if (module) module.style.display = 'block';
      const moduleTopic = document.querySelector('#module .topic');
      if (moduleTopic) moduleTopic.style.display = 'block';
      // On desktop, keep notepad visible; on mobile, hide it
      const notepad = document.getElementById('notepad');
      if (window.innerWidth >= 1025) {
        if (notepad) notepad.style.display = 'block';
      } else {
        if (notepad) notepad.style.display = 'none';
      }
    } else if (id === 'test') {
      // Hide module topic
      const moduleTopic = document.querySelector('#module .topic');
      if (moduleTopic) moduleTopic.style.display = 'none';
      // Hide discussion section
      const discussionSection = document.getElementById('Discussion');
      if (discussionSection) discussionSection.classList.remove('visible');
      // Hide task section
      const taskSection = document.getElementById('task');
      if (taskSection) taskSection.style.display = 'none';
      // Hide notes toggle button
      const toggleVideoNotes = document.getElementById('toggleVideoNotes');
      if (toggleVideoNotes) toggleVideoNotes.style.display = 'none';
      // Show test section
      const testSection = document.getElementById('test');
      if (testSection) testSection.classList.add('visible');
      // Hide notepad
      const notepad = document.getElementById('notepad');
      if (notepad) notepad.style.display = 'none';
      // Load the current coding test
      loadCurrentTest();
    } else if (id === 'task') {
      // Hide module topic
      const moduleTopic = document.querySelector('#module .topic');
      if (moduleTopic) moduleTopic.style.display = 'none';
      // Hide discussion section
      const discussionSection = document.getElementById('Discussion');
      if (discussionSection) discussionSection.classList.remove('visible');
      // Hide notes toggle button
      const toggleVideoNotes = document.getElementById('toggleVideoNotes');
      if (toggleVideoNotes) toggleVideoNotes.style.display = 'none';
      // Show task section
      const taskSection = document.getElementById('task');
      if (taskSection) taskSection.style.display = 'block';
      // Hide notepad
      const notepad = document.getElementById('notepad');
      if (notepad) notepad.style.display = 'none';
      // Load the current coding task
      loadCurrentTask();
    } else if (id === 'Discussion') {
      // Hide module topic
      const moduleTopic = document.querySelector('#module .topic');
      if (moduleTopic) moduleTopic.style.display = 'none';
      // Hide test section
      const testSection = document.getElementById('test');
      if (testSection) testSection.classList.remove('visible');
      // Hide task section
      const taskSection = document.getElementById('task');
      if (taskSection) taskSection.style.display = 'none';
      // Show discussion section
      const discussionSection = document.getElementById('Discussion');
      if (discussionSection) discussionSection.classList.add('visible');
      // Show the notes toggle button
      const toggleVideoNotes = document.getElementById('toggleVideoNotes');
      if (toggleVideoNotes) toggleVideoNotes.style.display = 'flex';
      // Reset video notes for new session
      videoNotes = [];
      updateFloatingNotesList();
    } else if (id === 'notepad') {
      // Only on mobile
      if (window.innerWidth < 1025) {
        // Hide module topic
        const moduleTopic = document.querySelector('#module .topic');
        if (moduleTopic) moduleTopic.style.display = 'none';
        // Hide test section
        const testSection = document.getElementById('test');
        if (testSection) testSection.classList.remove('visible');
        // Hide discussion section
        const discussionSection = document.getElementById('Discussion');
        if (discussionSection) discussionSection.classList.remove('visible');
        // Show notepad
        const notepad = document.getElementById('notepad');
        if (notepad) notepad.style.display = 'block';
      }
    }
  }

  const notepad = document.getElementById("notepad");
  const modBtn = document.getElementById("modBtn");
  const testBtn = document.getElementById("testBtn");
  const disBtn = document.getElementById("disBtn");
  const testSection = document.getElementById("test");
  const noteBtn = document.getElementById("noteBtn");
  const noteSection = document.getElementById("notepad")
  const moduleList = document.getElementById("moduleList");
  const moduleTopic = document.querySelector('#module .topic');
  const module = document.getElementById('module');
  const discussionSection = document.getElementById('Discussion');

  // Initial setup
  if (module) module.style.display = 'block';
  if (moduleTopic) moduleTopic.style.display = 'block';
  if (testSection) testSection.classList.remove('visible');
  if (discussionSection) discussionSection.classList.remove('visible');
  if (moduleList) moduleList.style.display = "block"; // List always visible, no toggle
  
  // Hide task section by default
  var taskSection = document.getElementById('task');
  if (taskSection) taskSection.style.display = "none";
  
  // Show notes-section by default on desktop
  if (window.innerWidth >= 1025) {
    if (noteSection) noteSection.style.display = "block";
  } else {
    if (noteSection) noteSection.style.display = "none";
  }
  // Initialize module view
  showtext('module');
  console.log('Initial setup complete. moduleList display:', moduleList ? moduleList.style.display : 'not found');

  // modBtn listener: switch to module viewyes (no toggle)
  if (modBtn) {
    modBtn.addEventListener("click", function () {
      console.log('modBtn clicked - switching to module');
      showText('module');
    });
  }
// testBtn listener: call showText('test') to show quiz, hide module and notepad
if (testBtn) {
  testBtn.addEventListener("click", function() {
    console.log('testBtn clicked - switching to test');
    showText('test');
  });
}

// disBtn listener: show discussion videos
if (disBtn) {
  disBtn.addEventListener("click", function() {
    showText('Discussion');
  });
}

if (noteBtn) {
  noteBtn.addEventListener("click", function() {
    console.log('noteBtn clicked - switching to notepad');
    showText('notepad');
  });
}

// ============================================
// Coding Task System
// ============================================

// Task button element
var taskBtn = document.getElementById('taskBtn');
if (taskBtn) {
  taskBtn.addEventListener('click', function() {
    showText('task');
  });
}

// Coding tasks database - questions from the video
var codingTasks = [
  {
    id: 1,
    title: "Variable Declaration",
    question: "From the video, write JavaScript code to declare a variable called 'greeting' and assign it the value 'Hello World', then log it to the console.",
    hint: "Use 'let' or 'const' to declare a variable, then use console.log() to print it.",
    starterCode: "// Declare a variable called 'greeting'\n// Log it to the console\n",
    testCode: "return greeting === 'Hello World';",
    expectedOutput: "Hello World"
  },
  {
    id: 2,
    title: "Array Creation",
    question: "Create an array called 'numbers' containing the values 1, 2, 3, 4, 5 and log the array to the console.",
    hint: "Use square brackets [] to create an array. Example: let arr = [1, 2, 3];",
    starterCode: "// Create an array called 'numbers'\n// Log the array\n",
    testCode: "return Array.isArray(numbers) && numbers.length === 5;",
    expectedOutput: "[1, 2, 3, 4, 5]"
  },
  {
    id: 3,
    title: "Function Declaration",
    question: "Write a function called 'add' that takes two parameters and returns their sum. Then call the function with 5 and 3 and log the result.",
    hint: "Use the 'function' keyword or arrow functions. Example: function add(a, b) { return a + b; }",
    starterCode: "// Write a function called 'add'\n// Call it with 5 and 3\n// Log the result\n",
    testCode: "return typeof add === 'function' && add(5, 3) === 8;",
    expectedOutput: "8"
  },
  {
    id: 4,
    title: "Object Creation",
    question: "Create an object called 'person' with properties name (set to 'John') and age (set to 25). Log the person object.",
    hint: "Use curly braces {} to create an object. Example: let obj = { key: value };",
    starterCode: "// Create an object called 'person'\n// Log the object\n",
    testCode: "return person && person.name === 'John' && person.age === 25;",
    expectedOutput: "{ name: 'John', age: 25 }"
  },
  {
    id: 5,
    title: "Loop Practice",
    question: "Write a for loop that logs numbers 1 to 5 to the console.",
    hint: "Use a for loop: for (let i = start; i <= end; i++) { console.log(i); }",
    starterCode: "// Write a for loop to log 1 to 5\n",
    testCode: "return true;", // User just needs to produce output
    expectedOutput: "1\n2\n3\n4\n5"
  }
];

// Current task tracking
var currentTaskIndex = 0;
var taskCompleted = {};

// Load saved task progress
function loadTaskProgress() {
  var saved = localStorage.getItem('jscode-task-progress');
  if (saved) {
    try {
      var data = JSON.parse(saved);
      taskCompleted = data.taskCompleted || {};
      currentTaskIndex = data.currentTaskIndex || 0;
    } catch (e) {
      taskCompleted = {};
      currentTaskIndex = 0;
    }
  }
}

// Save task progress
function saveTaskProgress() {
  var data = {
    currentTaskIndex: currentTaskIndex,
    taskCompleted: taskCompleted
  };
  localStorage.setItem('jscode-task-progress', JSON.stringify(data));
}

// Load current task
function loadCurrentTask() {
  loadTaskProgress();
  if (currentTaskIndex >= codingTasks.length) {
    currentTaskIndex = 0;
  }
  var task = codingTasks[currentTaskIndex];
  
  var taskTitle = document.getElementById('taskQuestionTitle');
  var taskText = document.getElementById('taskQuestionText');
  var codeEditor = document.getElementById('codeEditor');
  var hintText = document.getElementById('hintText');
  var taskProgressText = document.getElementById('taskProgressText');
  
  if (taskTitle) taskTitle.textContent = 'Task ' + task.id + ': ' + task.title;
  if (taskText) taskText.textContent = task.question;
  if (hintText) hintText.textContent = task.hint;
  if (taskProgressText) {
    if (taskCompleted[task.id]) {
      taskProgressText.textContent = 'Completed';
      taskProgressText.style.color = '#28a745';
    } else {
      taskProgressText.textContent = 'In progress - Task ' + (currentTaskIndex + 1) + ' of ' + codingTasks.length;
      taskProgressText.style.color = '#ffc107';
    }
  }
  
  // Load saved code or starter code
  var savedCode = localStorage.getItem('jscode-task-' + task.id + '-code');
  if (codeEditor) {
    codeEditor.value = savedCode || task.starterCode;
  }
}

// Reset code editor
function resetCurrentCode() {
  var task = codingTasks[currentTaskIndex];
  var codeEditor = document.getElementById('codeEditor');
  if (codeEditor && task) {
    codeEditor.value = task.starterCode;
    localStorage.removeItem('jscode-task-' + task.id + '-code');
  }
  var taskOutput = document.getElementById('taskOutput');
  var taskFeedback = document.getElementById('taskFeedback');
  if (taskOutput) taskOutput.innerHTML = '';
  if (taskFeedback) {
    taskFeedback.innerHTML = '';
    taskFeedback.className = 'feedback';
  }
}

// Run user code
function runUserCode() {
  var codeEditor = document.getElementById('codeEditor');
  var taskOutput = document.getElementById('taskOutput');
  var taskFeedback = document.getElementById('taskFeedback');
  var task = codingTasks[currentTaskIndex];
  
  if (!codeEditor || !task) return;
  
  var userCode = codeEditor.value;
  
  // Save user code
  localStorage.setItem('jscode-task-' + task.id + '-code', userCode);
  
  // Capture console.log output
  var logs = [];
  var originalLog = console.log;
  console.log = function(msg) {
    logs.push(String(msg));
    originalLog.apply(console, arguments);
  };
  
  try {
    // Execute user code
    var testFn = new Function(userCode);
    testFn();
    
    // Restore console.log
    console.log = originalLog;
    
    // Display output
    if (taskOutput) {
      taskOutput.innerHTML = '<strong>Output:</strong><pre>' + logs.join('\n') + '</pre>';
    }
    
    // Check if output matches expected
    var expectedLines = task.expectedOutput.split('\n');
    var isCorrect = logs.length === expectedLines.length && logs.every(function(log, i) {
      return log.trim() === expectedLines[i].trim();
    });
    
    if (isCorrect) {
      if (taskFeedback) {
        taskFeedback.innerHTML = '✓ Correct! Your code produces the expected output.';
        taskFeedback.className = 'feedback correct';
      }
      // Mark task as completed
      taskCompleted[task.id] = true;
      saveTaskProgress();
      // Update progress display
      var taskProgressText = document.getElementById('taskProgressText');
      if (taskProgressText) {
        taskProgressText.textContent = 'Completed!';
        taskProgressText.style.color = '#28a745';
      }
      // Move to next task after delay
      setTimeout(function() {
        if (currentTaskIndex < codingTasks.length - 1) {
          currentTaskIndex++;
          saveTaskProgress();
          loadCurrentTask();
        }
      }, 2000);
    } else {
      if (taskFeedback) {
        taskFeedback.innerHTML = '✗ Not quite right. Expected output:\n<pre>' + task.expectedOutput + '</pre>\nYour output:\n<pre>' + logs.join('\n') + '</pre>';
        taskFeedback.className = 'feedback incorrect';
      }
    }
  } catch (error) {
    console.log = originalLog;
    if (taskOutput) {
      taskOutput.innerHTML = '<strong>Error:</strong><pre>' + error.message + '</pre>';
    }
    if (taskFeedback) {
      taskFeedback.innerHTML = '✗ Error in your code: ' + error.message;
      taskFeedback.className = 'feedback incorrect';
    }
  }
}

// Show hint
function showHint() {
  var taskHint = document.getElementById('taskHint');
  if (taskHint) {
    taskHint.style.display = taskHint.style.display === 'none' ? 'block' : 'none';
  }
}

// Initialize task system
document.addEventListener('DOMContentLoaded', function() {
  var runCodeBtn = document.getElementById('runCodeBtn');
  var resetCodeBtn = document.getElementById('resetCodeBtn');
  var hintCodeBtn = document.getElementById('hintCodeBtn');
  
  if (runCodeBtn) {
    runCodeBtn.addEventListener('click', runUserCode);
  }
  if (resetCodeBtn) {
    resetCodeBtn.addEventListener('click', resetCurrentCode);
  }
  if (hintCodeBtn) {
    hintCodeBtn.addEventListener('click', showHint);
  }
  
  // Make functions available globally
  window.loadCurrentTask = loadCurrentTask;
  window.resetCurrentCode = resetCurrentCode;
  window.runUserCode = runUserCode;
  window.showHint = showHint;
});

// ============================================
// Test/Quiz System - Coding Challenges
// ============================================

// Test coding tasks database - questions from the video
var testCodingTasks = [
  {
    id: 1,
    title: "Variable Declaration",
    question: "From the video, write JavaScript code to declare a variable called 'greeting' and assign it the value 'Hello World', then log it to the console.",
    hint: "Use 'let' or 'const' to declare a variable, then use console.log() to print it.",
    starterCode: "// Declare a variable called 'greeting'\n// Log it to the console\n",
    expectedOutput: "Hello World"
  },
  {
    id: 2,
    title: "Array Creation",
    question: "Create an array called 'numbers' containing the values 1, 2, 3, 4, 5 and log the array to the console.",
    hint: "Use square brackets [] to create an array. Example: let arr = [1, 2, 3];",
    starterCode: "// Create an array called 'numbers'\n// Log the array\n",
    expectedOutput: "1,2,3,4,5"
  },
  {
    id: 3,
    title: "Function Declaration",
    question: "Write a function called 'add' that takes two parameters and returns their sum. Then call the function with 5 and 3 and log the result.",
    hint: "Use the 'function' keyword or arrow functions. Example: function add(a, b) { return a + b; }",
    starterCode: "// Write a function called 'add'\n// Call it with 5 and 3\n// Log the result\n",
    expectedOutput: "8"
  },
  {
    id: 4,
    title: "Object Creation",
    question: "Create an object called 'person' with properties name (set to 'John') and age (set to 25). Log the person object.",
    hint: "Use curly braces {} to create an object. Example: let obj = { key: value };",
    starterCode: "// Create an object called 'person'\n// Log the object\n",
    expectedOutput: "[object Object]"
  },
  {
    id: 5,
    title: "Loop Practice",
    question: "Write a for loop that logs numbers 1 to 5 to the console.",
    hint: "Use a for loop: for (let i = start; i <= end; i++) { console.log(i); }",
    starterCode: "// Write a for loop to log 1 to 5\n",
    expectedOutput: "1\n2\n3\n4\n5"
  },
  {
    id: 6,
    title: "String Methods",
    question: "Create a variable 'message' with value 'hello world' and use toUpperCase() to log it in uppercase.",
    hint: "Use the toUpperCase() method on a string. Example: message.toUpperCase()",
    starterCode: "// Create message variable\n// Log uppercase version\n",
    expectedOutput: "HELLO WORLD"
  },
  {
    id: 7,
    title: "Conditional Statement",
    question: "Write code that checks if a number 'x' is greater than 10. If true, log 'Greater', otherwise log 'Smaller'.",
    hint: "Use if-else statement. Example: if (x > 10) { ... } else { ... }",
    starterCode: "// Check if x is greater than 10\nlet x = 15;\n",
    expectedOutput: "Greater"
  },
  {
    id: 8,
    title: "Array Methods",
    question: "Create an array 'colors' with 'red', 'blue', 'green'. Use push() to add 'yellow', then log the array length.",
    hint: "Use push() to add elements. Use .length to get the length.",
    starterCode: "// Create array and add element\n// Log the length\n",
    expectedOutput: "4"
  }
];

// Current test task tracking
var currentTestIndex = 0;
var testCompleted = {};

// Load saved test progress
function loadTestProgress() {
  var saved = localStorage.getItem('jscode-test-progress');
  if (saved) {
    try {
      var data = JSON.parse(saved);
      testCompleted = data.testCompleted || {};
      currentTestIndex = data.currentTestIndex || 0;
    } catch (e) {
      testCompleted = {};
      currentTestIndex = 0;
    }
  }
}

// Save test progress
function saveTestProgress() {
  var data = {
    currentTestIndex: currentTestIndex,
    testCompleted: testCompleted
  };
  localStorage.setItem('jscode-test-progress', JSON.stringify(data));
}

// Load current test task
function loadCurrentTest() {
  loadTestProgress();
  if (currentTestIndex >= testCodingTasks.length) {
    currentTestIndex = 0;
  }
  var task = testCodingTasks[currentTestIndex];
  
  var taskTitle = document.getElementById('testQuestionTitle');
  var taskText = document.getElementById('testQuestionText');
  var codeEditor = document.getElementById('testCodeEditor');
  var hintText = document.getElementById('testHintText');
  var progressText = document.getElementById('testProgressText');
  
  if (taskTitle) taskTitle.textContent = 'Task ' + task.id + ': ' + task.title;
  if (taskText) taskText.textContent = task.question;
  if (hintText) hintText.textContent = task.hint;
  if (progressText) {
    if (testCompleted[task.id]) {
      progressText.textContent = 'Completed';
      progressText.style.color = '#28a745';
    } else {
      progressText.textContent = 'In progress - Task ' + (currentTestIndex + 1) + ' of ' + testCodingTasks.length;
      progressText.style.color = '#ffc107';
    }
  }
  
  // Load saved code or starter code
  var savedCode = localStorage.getItem('jscode-test-' + task.id + '-code');
  if (codeEditor) {
    codeEditor.value = savedCode || task.starterCode;
  }
}

// Reset code editor
function resetTestCode() {
  var task = testCodingTasks[currentTestIndex];
  var codeEditor = document.getElementById('testCodeEditor');
  if (codeEditor && task) {
    codeEditor.value = task.starterCode;
    localStorage.removeItem('jscode-test-' + task.id + '-code');
  }
  var testOutput = document.getElementById('testOutput');
  var testFeedback = document.getElementById('testFeedback');
  if (testOutput) testOutput.innerHTML = '';
  if (testFeedback) {
    testFeedback.innerHTML = '';
    testFeedback.className = 'test-feedback';
  }
}

// Run user code
function runTestCode() {
  var codeEditor = document.getElementById('testCodeEditor');
  var testOutput = document.getElementById('testOutput');
  var testFeedback = document.getElementById('testFeedback');
  var task = testCodingTasks[currentTestIndex];
  
  if (!codeEditor || !task) return;
  
  var userCode = codeEditor.value;
  
  // Save user code
  localStorage.setItem('jscode-test-' + task.id + '-code', userCode);
  
  // Capture console.log output
  var logs = [];
  var originalLog = console.log;
  console.log = function(msg) {
    logs.push(String(msg));
    originalLog.apply(console, arguments);
  };
  
  try {
    // Execute user code
    var testFn = new Function(userCode);
    testFn();
    
    // Restore console.log
    console.log = originalLog;
    
    // Display output
    if (testOutput) {
      testOutput.innerHTML = '<strong>Output:</strong><pre>' + logs.join('\n') + '</pre>';
    }
    
    // Check if output matches expected
    var expectedNormalized = task.expectedOutput.toLowerCase().replace(/\s/g, '');
    var userOutputNormalized = logs.join('\n').toLowerCase().replace(/,/g, '').replace(/\s/g, '');
    
    var isCorrect = userOutputNormalized.includes(expectedNormalized) || expectedNormalized.includes(userOutputNormalized);
    
    if (isCorrect) {
      if (testFeedback) {
        testFeedback.innerHTML = '✓ Correct! Your code produces the expected output.';
        testFeedback.className = 'test-feedback correct';
      }
      // Mark task as completed
      testCompleted[task.id] = true;
      saveTestProgress();
      // Update progress display
      var progressText = document.getElementById('testProgressText');
      if (progressText) {
        progressText.textContent = 'Completed!';
        progressText.style.color = '#28a745';
      }
      // Move to next task after delay
      setTimeout(function() {
        if (currentTestIndex < testCodingTasks.length - 1) {
          currentTestIndex++;
          saveTestProgress();
          loadCurrentTest();
        }
      }, 2000);
    } else {
      if (testFeedback) {
        testFeedback.innerHTML = '✗ Not quite right. Expected output: ' + task.expectedOutput + '<br>Your output: ' + logs.join('\n');
        testFeedback.className = 'test-feedback incorrect';
      }
    }
  } catch (error) {
    console.log = originalLog;
    if (testOutput) {
      testOutput.innerHTML = '<strong>Error:</strong><pre>' + error.message + '</pre>';
    }
    if (testFeedback) {
      testFeedback.innerHTML = '✗ Error in your code: ' + error.message;
      testFeedback.className = 'test-feedback incorrect';
    }
  }
}

// Show hint
function showTestHint() {
  var testHint = document.getElementById('testHint');
  if (testHint) {
    testHint.style.display = testHint.style.display === 'none' ? 'block' : 'none';
  }
}

// Initialize test system
document.addEventListener('DOMContentLoaded', function() {
  var runTestCodeBtn = document.getElementById('runTestCodeBtn');
  var resetTestCodeBtn = document.getElementById('resetTestCodeBtn');
  var hintTestCodeBtn = document.getElementById('hintTestCodeBtn');
  
  if (runTestCodeBtn) {
    runTestCodeBtn.addEventListener('click', runTestCode);
  }
  if (resetTestCodeBtn) {
    resetTestCodeBtn.addEventListener('click', resetTestCode);
  }
  if (hintTestCodeBtn) {
    hintTestCodeBtn.addEventListener('click', showTestHint);
  }
  
  // Make functions available globally
  window.loadCurrentTest = loadCurrentTest;
  window.resetTestCode = resetTestCode;
  window.runTestCode = runTestCode;
  window.showTestHint = showTestHint;
});