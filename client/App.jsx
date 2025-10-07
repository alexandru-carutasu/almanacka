import React, { useState, useEffect } from 'react';

// ICONS - Using SVG strings directly to keep it all in one file
const BookOpen = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
  </svg>
);
const CalendarIcon = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line>
    </svg>
);
const PlusCircle = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="16"></line><line x1="8" y1="12" x2="16" y2="12"></line>
  </svg>
);
const ArrowLeft = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline>
  </svg>
);
const ChevronLeft = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
);
const ChevronRight = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
);
const Trash2 = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line>
  </svg>
);
const Target = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle>
    </svg>
);
const TrendingUp = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline>
    </svg>
);
const Edit = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
  </svg>
);

const colorThemes = {
  blue: { bg: 'bg-blue-500', text: 'text-blue-200', border: 'border-blue-500', accent: 'bg-blue-600', dot: 'bg-blue-400' },
  purple: { bg: 'bg-purple-500', text: 'text-purple-200', border: 'border-purple-500', accent: 'bg-purple-600', dot: 'bg-purple-400' },
  green: { bg: 'bg-green-500', text: 'text-green-200', border: 'border-green-500', accent: 'bg-green-600', dot: 'bg-green-400' },
  red: { bg: 'bg-red-500', text: 'text-red-200', border: 'border-red-500', accent: 'bg-red-600', dot: 'bg-red-400' },
  yellow: { bg: 'bg-yellow-500', text: 'text-yellow-200', border: 'border-yellow-500', accent: 'bg-yellow-600', dot: 'bg-yellow-400' },
  indigo: { bg: 'bg-indigo-500', text: 'text-indigo-200', border: 'border-indigo-500', accent: 'bg-indigo-600', dot: 'bg-indigo-400' },
};
const colorKeys = Object.keys(colorThemes);

// Helper functions (remain unchanged)
const calculateGrade = (assessments = []) => {
    const graded = assessments.filter(a => a.score !== null && a.score !== '');
    if (graded.length === 0) return { grade: 0, weightedTotal: 100 };
    
    const totalWeight = graded.reduce((sum, a) => sum + parseFloat(a.weight), 0);
    const weightedScore = graded.reduce((sum, a) => sum + (parseFloat(a.score) * (parseFloat(a.weight))), 0);

    if (totalWeight === 0) return { grade: 0, weightedTotal: 100 };
    
    const grade = weightedScore / totalWeight;
    return { grade: grade, weightedTotal: totalWeight };
};

const calculateRequiredGrade = (assessments = [], targetGrade) => {
    const totalWeight = assessments.reduce((sum, a) => sum + parseFloat(a.weight || 0), 0);
    if (totalWeight === 0) return { status: 'no_assessments' };

    const graded = assessments.filter(a => a.score !== null && a.score !== '');
    const ungraded = assessments.filter(a => a.score === null || a.score === '');

    const currentWeightedScore = graded.reduce((sum, a) => sum + (parseFloat(a.score) * parseFloat(a.weight)), 0);
    const ungradedWeight = ungraded.reduce((sum, a) => sum + parseFloat(a.weight || 0), 0);

    if (ungradedWeight === 0) {
        const finalGrade = calculateGrade(assessments).grade;
        return { status: finalGrade >= targetGrade ? 'achieved' : 'complete' };
    }

    const requiredPoints = (parseFloat(targetGrade) * totalWeight) - currentWeightedScore;
    const requiredAverage = requiredPoints / ungradedWeight;

    if (requiredAverage > 100) return { status: 'impossible', required: requiredAverage };
    if (requiredAverage <= 0) return { status: 'achieved' };
    
    return { status: 'possible', required: requiredAverage };
};

// --- Main App Component ---
// This is the root of your application.
export default function App() {
    // State is now initialized as empty and will be filled by API calls.
    const [subjects, setSubjects] = useState([]);
    const [events, setEvents] = useState([]);
    const [view, setView] = useState('subjects');
    const [selectedSubjectId, setSelectedSubjectId] = useState(null);
    const [modal, setModal] = useState({ type: null, data: null });
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    // IMPORTANT: Replace this with your actual backend URL for production.
    // For local development, it's set to 'http://localhost:3001'.
    const API_URL = 'http://localhost:3001';

    // Fetch all data from the backend when the app first loads.
    useEffect(() => {
        const fetchData = async () => {
            try {
                setIsLoading(true);
                // Fetch subjects and events in parallel for efficiency.
                const [subjectsResponse, eventsResponse] = await Promise.all([
                    fetch(`${API_URL}/api/subjects`),
                    fetch(`${API_URL}/api/events`)
                ]);

                if (!subjectsResponse.ok || !eventsResponse.ok) {
                    throw new Error('Network response was not ok');
                }

                const subjectsData = await subjectsResponse.json();
                const eventsData = await eventsResponse.json();
                
                // Ensure assessments is always an array
                const formattedSubjects = subjectsData.map(s => ({...s, assessments: s.assessments || []}));

                setSubjects(formattedSubjects);
                setEvents(eventsData);
                setError(null);
            } catch (err) {
                console.error("Failed to fetch data:", err);
                setError("Could not connect to the server. Please check your connection and try again.");
            } finally {
                setIsLoading(false);
            }
        };

        fetchData();
    }, [API_URL]); // Dependency array ensures this runs only once on mount.

    const handleSelectSubject = (id) => setSelectedSubjectId(id);
    const handleBackToDashboard = () => setSelectedSubjectId(null);

    // --- CRUD Operations for Subjects ---
    const handleAddSubject = async (subjectData) => {
        try {
            const response = await fetch(`${API_URL}/api/subjects`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(subjectData),
            });
            if (!response.ok) throw new Error('Failed to add subject.');
            const newSubject = await response.json();
            setSubjects([...subjects, { ...newSubject, assessments: [] }]); // Add new subject to state
            setModal({ type: null, data: null });
        } catch (err) {
            console.error(err);
            // Here you could set an error state to show the user
        }
    };

    const handleUpdateSubject = async (updatedSubject) => {
        try {
            const response = await fetch(`${API_URL}/api/subjects/${updatedSubject.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updatedSubject),
            });
            if (!response.ok) throw new Error('Failed to update subject.');
            const data = await response.json();
            setSubjects(subjects.map(s => s.id === updatedSubject.id ? data : s));
            setModal({ type: null, data: null });
        } catch (err) {
            console.error(err);
        }
    };

    const handleDeleteSubject = async (id) => {
        if (window.confirm('Are you sure you want to delete this subject and all its data?')) {
            try {
                const response = await fetch(`${API_URL}/api/subjects/${id}`, {
                    method: 'DELETE',
                });
                if (!response.ok) throw new Error('Failed to delete subject.');
                setSubjects(subjects.filter(s => s.id !== id));
                handleBackToDashboard();
            } catch (err) {
                console.error(err);
            }
        }
    };

    const handleUpdateNotes = async (subjectId, notes) => {
        const subject = subjects.find(s => s.id === subjectId);
        const updatedSubject = { ...subject, notes };
        
        try {
            const response = await fetch(`${API_URL}/api/subjects/${subjectId}/notes`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ notes }),
            });
            if (!response.ok) throw new Error('Failed to update notes.');
            setSubjects(subjects.map(s => s.id === subjectId ? updatedSubject : s));
        } catch(err) {
            console.error(err);
        }
    };

    // --- CRUD Operations for Assessments ---
    const handleAddAssessment = async (subjectId, assessment) => {
        try {
            const response = await fetch(`${API_URL}/api/subjects/${subjectId}/assessments`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(assessment),
            });
            if (!response.ok) throw new Error('Failed to add assessment.');
            const newAssessment = await response.json();
            setSubjects(subjects.map(s => {
                if (s.id === subjectId) {
                    return { ...s, assessments: [...s.assessments, newAssessment] };
                }
                return s;
            }));
            setModal({ type: null, data: null });
        } catch (err) {
            console.error(err);
        }
    };

    const handleUpdateAssessment = async (subjectId, updatedAssessment) => {
        try {
            const response = await fetch(`${API_URL}/api/assessments/${updatedAssessment.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updatedAssessment),
            });
            if (!response.ok) throw new Error('Failed to update assessment.');
             setSubjects(subjects.map(s => {
                if (s.id === subjectId) {
                    return {
                        ...s,
                        assessments: s.assessments.map(a => a.id === updatedAssessment.id ? updatedAssessment : a)
                    };
                }
                return s;
            }));
        } catch (err) {
            console.error(err);
        }
    };
    
    const handleDeleteAssessment = async (subjectId, assessmentId) => {
         try {
            const response = await fetch(`${API_URL}/api/assessments/${assessmentId}`, {
                method: 'DELETE',
            });
            if (!response.ok) throw new Error('Failed to delete assessment.');
            setSubjects(subjects.map(s => {
                if (s.id === subjectId) {
                    return { ...s, assessments: s.assessments.filter(a => a.id !== assessmentId) };
                }
                return s;
            }));
        } catch (err) {
            console.error(err);
        }
    };

    const handleUpdateAttendance = async (subjectId, newAttendance) => {
         try {
            const response = await fetch(`${API_URL}/api/subjects/${subjectId}/attendance`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newAttendance),
            });
            if (!response.ok) throw new Error('Failed to update attendance.');
            setSubjects(subjects.map(s => s.id === subjectId ? { ...s, attendance: newAttendance } : s));
        } catch(err) {
            console.error(err);
        }
    };

    // --- CRUD Operations for Events ---
    const handleAddOrUpdateEvent = async (event) => {
        const url = event.id ? `${API_URL}/api/events/${event.id}` : `${API_URL}/api/events`;
        const method = event.id ? 'PUT' : 'POST';

        try {
            const response = await fetch(url, {
                method: method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(event),
            });
            if (!response.ok) throw new Error('Failed to save event.');
            const savedEvent = await response.json();
            if (event.id) {
                setEvents(events.map(e => e.id === savedEvent.id ? savedEvent : e));
            } else {
                setEvents([...events, savedEvent]);
            }
            setModal({ type: null, data: null });
        } catch (err) {
            console.error(err);
        }
    };

    const handleDeleteEvent = async (eventId) => {
         try {
            const response = await fetch(`${API_URL}/api/events/${eventId}`, {
                method: 'DELETE',
            });
            if (!response.ok) throw new Error('Failed to delete event.');
            setEvents(events.filter(e => e.id !== eventId));
            setModal({ type: null, data: null });
        } catch (err) {
            console.error(err);
        }
    };

    const selectedSubject = subjects.find(s => s.id === selectedSubjectId);

    const renderView = () => {
        if (isLoading) {
            return <div className="text-center text-gray-400 mt-20">Loading your academic universe...</div>;
        }
        if (error) {
            return <div className="text-center text-red-400 mt-20 bg-red-900 bg-opacity-30 p-6 rounded-lg">{error}</div>;
        }

        if (selectedSubject) {
            return (
                 <SubjectDetail 
                    subject={selectedSubject} 
                    onBack={handleBackToDashboard}
                    onDelete={handleDeleteSubject}
                    onAddAssessment={() => setModal({ type: 'addAssessment', data: { subjectId: selectedSubject.id }})}
                    onUpdateAssessment={handleUpdateAssessment}
                    onDeleteAssessment={handleDeleteAssessment}
                    onUpdateAttendance={handleUpdateAttendance}
                    onUpdateNotes={handleUpdateNotes}
                />
            )
        }
        switch (view) {
            case 'calendar':
                return <CalendarView events={events} onAddEvent={(date) => setModal({ type: 'addEvent', data: { date } })} onViewEvent={(event) => setModal({ type: 'viewEvent', data: event })} />;
            case 'subjects':
            default:
                return (
                    <Dashboard 
                        subjects={subjects} 
                        onSelectSubject={handleSelectSubject} 
                        onAddSubject={() => setModal({ type: 'addSubject', data: null })}
                    />
                );
        }
    }

    return (
        <div className="bg-gray-900 text-white min-h-screen font-sans">
            <div className="container mx-auto p-4 sm:p-6 lg:p-8">
                 {!selectedSubjectId && <ViewToggle view={view} setView={setView} />}
                 {renderView()}

                {modal.type && (
                    <Modal onClose={() => setModal({ type: null, data: null })}>
                        {modal.type === 'addSubject' && <SubjectForm onSubmit={handleAddSubject} onCancel={() => setModal({ type: null, data: null })} />}
                        {modal.type === 'editSubject' && <SubjectForm subject={modal.data} onSubmit={handleUpdateSubject} onCancel={() => setModal({ type: null, data: null })} />}
                        {modal.type === 'addAssessment' && <AssessmentForm subjectId={modal.data.subjectId} onSubmit={handleAddAssessment} onCancel={() => setModal({ type: null, data: null })} />}
                        {modal.type === 'addEvent' && <EventForm event={{...modal.data}} onSubmit={handleAddOrUpdateEvent} onCancel={() => setModal({ type: null, data: null })} />}
                        {modal.type === 'viewEvent' && <EventView event={modal.data} onDelete={handleDeleteEvent} onEdit={(event) => setModal({ type: 'addEvent', data: event })} />}
                    </Modal>
                )}
            </div>
        </div>
    );
}

// --- Sub-components ---
// The components below this line have not been changed, as they only receive props and render UI.
// They don't need to know where the data comes from (localStorage or an API).

const ViewToggle = ({ view, setView }) => (
    <div className="flex justify-center mb-8">
        <div className="bg-gray-800 p-1 rounded-full flex items-center">
            <button 
                onClick={() => setView('subjects')}
                className={`px-6 py-2 rounded-full text-sm font-semibold transition-colors duration-300 flex items-center gap-2 ${view === 'subjects' ? 'bg-purple-600 text-white' : 'text-gray-400 hover:text-white'}`}>
                <BookOpen className="w-5 h-5"/> Subjects
            </button>
            <button 
                onClick={() => setView('calendar')}
                className={`px-6 py-2 rounded-full text-sm font-semibold transition-colors duration-300 flex items-center gap-2 ${view === 'calendar' ? 'bg-purple-600 text-white' : 'text-gray-400 hover:text-white'}`}>
                <CalendarIcon className="w-5 h-5"/> Calendar
            </button>
        </div>
    </div>
);


const Dashboard = ({ subjects, onSelectSubject, onAddSubject }) => {
    return (
        <div className="animate-fade-in">
            <header className="mb-8 text-center">
                <h1 className="text-4xl font-bold text-gray-100">College Success Hub</h1>
                <p className="text-gray-400 mt-2">Your central command for academic excellence.</p>
            </header>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {subjects.map(subject => (
                    <SubjectCard key={subject.id} subject={subject} onSelect={() => onSelectSubject(subject.id)} />
                ))}
                <AddSubjectCard onAdd={onAddSubject} />
            </div>
        </div>
    );
};

const SubjectCard = ({ subject, onSelect }) => {
    const { grade } = calculateGrade(subject.assessments);
    const theme = colorThemes[subject.color] || colorThemes.blue;

    return (
        <div onClick={onSelect} className={`p-5 rounded-2xl shadow-lg cursor-pointer transform hover:-translate-y-1 transition-transform duration-300 ${theme.bg} relative overflow-hidden`}>
            <div className="absolute -right-4 -bottom-4 opacity-10">
                <BookOpen className="w-24 h-24" />
            </div>
            <h3 className="text-xl font-bold text-white z-10 relative">{subject.name}</h3>
            <p className={`${theme.text} mb-4 z-10 relative`}>{subject.credits || 0} Credits</p>
            <div className="z-10 relative">
                <p className="text-3xl font-bold text-white">{grade.toFixed(1)}%</p>
                <div className="w-full bg-black bg-opacity-20 rounded-full h-2.5 mt-2">
                    <div className="bg-white h-2.5 rounded-full" style={{ width: `${grade}%` }}></div>
                </div>
            </div>
        </div>
    );
};

const AddSubjectCard = ({ onAdd }) => {
    return (
        <div onClick={onAdd} className="p-5 rounded-2xl shadow-lg cursor-pointer bg-gray-800 border-2 border-dashed border-gray-600 flex flex-col items-center justify-center text-gray-400 hover:bg-gray-700 hover:border-gray-500 transition-colors duration-300 min-h-[180px]">
            <PlusCircle className="w-12 h-12 mb-2" />
            <h3 className="text-lg font-semibold">Add New Subject</h3>
        </div>
    );
};

const SubjectDetail = ({ subject, onBack, onDelete, onAddAssessment, onUpdateAssessment, onDeleteAssessment, onUpdateAttendance, onUpdateNotes }) => {
    const { grade, weightedTotal } = calculateGrade(subject.assessments);
    const theme = colorThemes[subject.color] || colorThemes.blue;
    const attendancePercentage = subject.attendance.total > 0 ? (subject.attendance.present / subject.attendance.total) * 100 : 0;
    
    return (
        <div className="animate-fade-in">
            <button onClick={onBack} className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors duration-300">
                <ArrowLeft className="w-5 h-5" />
                Back to Dashboard
            </button>
            <header className={`p-6 rounded-2xl shadow-lg ${theme.bg} mb-8`}>
                <div className="flex justify-between items-start">
                    <div>
                         <h1 className="text-3xl font-bold text-white">{subject.name}</h1>
                         <p className={`${theme.text}`}>{subject.credits || 0} Credits</p>
                    </div>
                    <button onClick={() => onDelete(subject.id)} className="p-2 bg-black bg-opacity-20 rounded-full hover:bg-opacity-40 transition-colors duration-300">
                        <Trash2 className="w-5 h-5 text-white"/>
                    </button>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-semibold">Assessments</h2>
                            <button onClick={onAddAssessment} className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white ${theme.accent} hover:opacity-90 transition-opacity`}>
                                <PlusCircle className="w-4 h-4" /> Add
                            </button>
                        </div>
                        <div className="space-y-4">
                            {subject.assessments && subject.assessments.length > 0 ? subject.assessments.map(ass => (
                                <AssessmentItem key={ass.id} assessment={ass} subjectId={subject.id} theme={theme} onUpdate={onUpdateAssessment} onDelete={onDeleteAssessment} />
                            )) : <p className="text-gray-400 text-center py-4">No assessments added yet.</p>}
                        </div>
                    </div>
                     <div className="bg-gray-800 p-6 rounded-2xl shadow-lg mt-8">
                        <h2 className="text-xl font-semibold mb-4">Notes</h2>
                        <textarea 
                            value={subject.notes || ''}
                            onChange={(e) => onUpdateNotes(subject.id, e.target.value)}
                            className="w-full h-32 p-3 bg-gray-700 rounded-lg text-gray-300 focus:ring-2 focus:ring-purple-500 border-none resize-none"
                            placeholder="Jot down important reminders, deadlines, or thoughts..."
                        />
                    </div>
                </div>
                <div className="space-y-8">
                     <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
                        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2"><TrendingUp className={`w-5 h-5 ${theme.text}`} /> Current Grade</h3>
                        <p className="text-5xl font-bold text-white">{grade.toFixed(1)}%</p>
                        <div className="w-full bg-gray-700 rounded-full h-3 mt-4">
                            <div className={`${theme.bg} h-3 rounded-full`} style={{ width: `${grade}%` }}></div>
                        </div>
                        <p className="text-sm text-gray-400 mt-2">Based on {weightedTotal}% of total weight.</p>
                     </div>
                     <WhatIfCalculator assessments={subject.assessments} targetGrade={subject.targetGrade} theme={theme} />
                    <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
                        <h3 className="text-lg font-semibold mb-4">Attendance</h3>
                        <div className="flex items-center justify-between mb-2">
                             <p className="text-3xl font-bold">{attendancePercentage.toFixed(0)}%</p>
                             <span className="text-gray-400">{subject.attendance.present} / {subject.attendance.total} classes</span>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-3">
                            <div className={`${theme.bg} h-3 rounded-full`} style={{ width: `${attendancePercentage}%` }}></div>
                        </div>
                         <div className="flex gap-2 mt-4">
                            <button onClick={() => onUpdateAttendance(subject.id, { ...subject.attendance, present: subject.attendance.present + 1, total: subject.attendance.total + 1 })} className="w-full bg-gray-700 hover:bg-gray-600 py-2 rounded-lg text-sm transition-colors">+ Present</button>
                            <button onClick={() => onUpdateAttendance(subject.id, { ...subject.attendance, total: subject.attendance.total + 1 })} className="w-full bg-gray-700 hover:bg-gray-600 py-2 rounded-lg text-sm transition-colors">+ Absent</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const WhatIfCalculator = ({ assessments, targetGrade, theme }) => {
    const result = calculateRequiredGrade(assessments, targetGrade);
    let message, subtext;
    const iconColor = theme.text || 'text-gray-400';

    switch (result.status) {
        case 'possible':
            message = `${result.required.toFixed(1)}%`;
            subtext = "Avg. score needed on remaining assessments to reach your goal.";
            break;
        case 'achieved':
            message = "Achieved!";
            subtext = "You've already met or exceeded your target grade. Keep it up!";
            break;
        case 'impossible':
            message = "Unlikely";
            subtext = `You'd need to average ${result.required.toFixed(1)}% on remaining work.`;
            break;
        case 'complete':
             message = "Complete";
            subtext = "All assessments are graded. Your final score is locked in.";
            break;
        default:
             message = "N/A";
             subtext = "Add weighted assessments to enable this calculation.";
    }

    return (
        <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2"><Target className={`w-5 h-5 ${iconColor}`} /> Grade Forecaster</h3>
            <p className="text-5xl font-bold text-white">{message}</p>
            <p className="text-sm text-gray-400 mt-2 h-10">{subtext}</p>
        </div>
    );
};

const AssessmentItem = ({ assessment, subjectId, theme, onUpdate, onDelete }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [score, setScore] = useState(assessment.score);
    
    const handleScoreChange = (e) => {
        const val = e.target.value;
        if (val === '' || (val >= 0 && val <= 100)) {
            setScore(val);
        }
    }
    
    const handleBlur = () => {
        setIsEditing(false);
        onUpdate(subjectId, { ...assessment, score: score === '' ? null : parseFloat(score) });
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            e.target.blur();
        }
    };

    return (
        <div className="flex items-center justify-between bg-gray-700 p-4 rounded-lg">
            <div>
                <p className="font-semibold text-gray-200">{assessment.name}</p>
                <p className="text-sm text-gray-400">Weight: {assessment.weight}%</p>
            </div>
            <div className="flex items-center gap-4">
                {isEditing ? (
                    <input 
                        type="number"
                        value={score === null ? '' : score}
                        onChange={handleScoreChange}
                        onBlur={handleBlur}
                        onKeyDown={handleKeyDown}
                        autoFocus
                        className={`w-20 text-center bg-gray-600 text-white font-bold py-1 px-2 rounded-md border-2 ${theme.border} focus:outline-none`}
                    />
                ) : (
                    <span 
                        onClick={() => setIsEditing(true)}
                        className={`text-lg font-bold py-1 px-3 rounded-md cursor-pointer ${assessment.score !== null ? `${theme.text} ${theme.accent}` : 'text-gray-400 bg-gray-600'}`}
                    >
                        {assessment.score !== null ? `${assessment.score}%` : 'N/A'}
                    </span>
                )}
                <button onClick={() => onDelete(subjectId, assessment.id)} className="text-gray-500 hover:text-red-400 transition-colors">
                    <Trash2 className="w-4 h-4"/>
                </button>
            </div>
        </div>
    );
};

const Modal = ({ children, onClose }) => {
    return (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 animate-fade-in" onClick={onClose}>
            <div className="bg-gray-800 p-8 rounded-2xl shadow-2xl w-full max-w-md m-4" onClick={e => e.stopPropagation()}>
                {children}
            </div>
        </div>
    );
};

const SubjectForm = ({ subject = {}, onSubmit, onCancel }) => {
    const [formData, setFormData] = useState({
        name: subject.name || '',
        credits: subject.credits || '',
        targetGrade: subject.targetGrade || '85',
        color: subject.color || colorKeys[Math.floor(Math.random() * colorKeys.length)],
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit({ ...subject, ...formData });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <h2 className="text-2xl font-bold text-white">{subject.id ? 'Edit Subject' : 'Add New Subject'}</h2>
            <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-1">Subject Name</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} className="w-full bg-gray-700 text-white p-3 rounded-lg focus:ring-2 focus:ring-purple-500 border-none" required />
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label htmlFor="credits" className="block text-sm font-medium text-gray-400 mb-1">Credits</label>
                    <input type="number" name="credits" value={formData.credits} onChange={handleChange} className="w-full bg-gray-700 text-white p-3 rounded-lg focus:ring-2 focus:ring-purple-500 border-none" required />
                </div>
                <div>
                    <label htmlFor="targetGrade" className="block text-sm font-medium text-gray-400 mb-1">Target Grade (%)</label>
                    <input type="number" name="targetGrade" value={formData.targetGrade} onChange={handleChange} className="w-full bg-gray-700 text-white p-3 rounded-lg focus:ring-2 focus:ring-purple-500 border-none" required />
                </div>
            </div>
             <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Color Theme</label>
                <div className="flex flex-wrap gap-3">
                    {colorKeys.map(color => (
                        <button type="button" key={color} onClick={() => setFormData({...formData, color})} className={`w-10 h-10 rounded-full ${colorThemes[color].bg} transition-transform transform hover:scale-110 ${formData.color === color ? 'ring-2 ring-offset-2 ring-offset-gray-800 ring-white' : ''}`}></button>
                    ))}
                </div>
            </div>
            <div className="flex justify-end gap-4 pt-4">
                <button type="button" onClick={onCancel} className="px-6 py-2 rounded-lg text-gray-300 bg-gray-700 hover:bg-gray-600 transition-colors">Cancel</button>
                <button type="submit" className="px-6 py-2 rounded-lg text-white bg-purple-600 hover:bg-purple-700 transition-colors font-semibold">{subject.id ? 'Save Changes' : 'Add Subject'}</button>
            </div>
        </form>
    );
};

const AssessmentForm = ({ subjectId, onSubmit, onCancel }) => {
    const [formData, setFormData] = useState({ name: '', weight: '' });
    
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(subjectId, { ...formData, score: null });
    };

    return (
         <form onSubmit={handleSubmit} className="space-y-6">
            <h2 className="text-2xl font-bold text-white">New Assessment</h2>
            <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-1">Assessment Name</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} className="w-full bg-gray-700 text-white p-3 rounded-lg focus:ring-2 focus:ring-purple-500 border-none" required placeholder="e.g., Final Exam"/>
            </div>
            <div>
                <label htmlFor="weight" className="block text-sm font-medium text-gray-400 mb-1">Weight (%)</label>
                <input type="number" name="weight" value={formData.weight} onChange={handleChange} className="w-full bg-gray-700 text-white p-3 rounded-lg focus:ring-2 focus:ring-purple-500 border-none" required placeholder="e.g., 40"/>
            </div>
            <div className="flex justify-end gap-4 pt-4">
                <button type="button" onClick={onCancel} className="px-6 py-2 rounded-lg text-gray-300 bg-gray-700 hover:bg-gray-600 transition-colors">Cancel</button>
                <button type="submit" className="px-6 py-2 rounded-lg text-white bg-purple-600 hover:bg-purple-700 transition-colors font-semibold">Add Assessment</button>
            </div>
        </form>
    );
};

const CalendarView = ({ events, onAddEvent, onViewEvent }) => {
    const [currentDate, setCurrentDate] = useState(new Date());

    const startDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();
    const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();

    const days = Array.from({ length: startDay }, (_, i) => ({ empty: true, key: `empty-${i}` }));
    for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
        const dateString = date.toISOString().split('T')[0];
        days.push({
            day,
            date: dateString,
            isToday: dateString === new Date().toISOString().split('T')[0],
            events: events.filter(e => e.date === dateString)
        });
    }

    const changeMonth = (offset) => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + offset, 1));
    };

    return (
        <div className="bg-gray-800 p-6 rounded-2xl shadow-lg animate-fade-in">
            <div className="flex justify-between items-center mb-6">
                <button onClick={() => changeMonth(-1)} className="p-2 rounded-full hover:bg-gray-700"><ChevronLeft/></button>
                <h2 className="text-2xl font-bold text-white">{currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}</h2>
                <button onClick={() => changeMonth(1)} className="p-2 rounded-full hover:bg-gray-700"><ChevronRight/></button>
            </div>
            <div className="grid grid-cols-7 gap-1 text-center text-gray-400 text-sm mb-2">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => <div key={day}>{day}</div>)}
            </div>
            <div className="grid grid-cols-7 gap-2">
                {days.map((dayInfo) => (
                    <div 
                        key={dayInfo.key || dayInfo.date} 
                        className={`h-28 sm:h-32 rounded-lg p-2 flex flex-col transition-colors duration-300 ${dayInfo.empty ? 'bg-gray-800' : 'bg-gray-700 hover:bg-gray-600 cursor-pointer'}`}
                        onClick={() => !dayInfo.empty && onAddEvent(dayInfo.date)}
                    >
                        {!dayInfo.empty && (
                            <>
                                <span className={`font-semibold ${dayInfo.isToday ? 'bg-purple-600 text-white rounded-full w-7 h-7 flex items-center justify-center' : ''}`}>{dayInfo.day}</span>
                                <div className="mt-1 flex-grow overflow-y-auto no-scrollbar">
                                    {dayInfo.events.map(event => (
                                        <div key={event.id} onClick={(e) => { e.stopPropagation(); onViewEvent(event); }} className={`text-xs p-1 rounded-md mb-1 flex items-center gap-1.5 ${colorThemes[event.color]?.bg} text-white truncate`}>
                                            <span className={`w-2 h-2 rounded-full ${colorThemes[event.color]?.dot} bg-opacity-70`}></span>
                                            {event.title}
                                        </div>
                                    ))}
                                </div>
                            </>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

const EventForm = ({ event = {}, onSubmit, onCancel }) => {
    const [formData, setFormData] = useState({
        title: event.title || '',
        date: event.date || new Date().toISOString().split('T')[0],
        startTime: event.startTime || '',
        endTime: event.endTime || '',
        color: event.color || colorKeys[0],
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit({ ...event, ...formData });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <h2 className="text-2xl font-bold text-white">{event.id ? 'Edit Event' : 'New Event'}</h2>
            <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Event Title</label>
                <input type="text" name="title" value={formData.title} onChange={handleChange} className="w-full bg-gray-700 text-white p-3 rounded-lg focus:ring-2 focus:ring-purple-500 border-none" required />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Date</label>
                <input type="date" name="date" value={formData.date} onChange={handleChange} className="w-full bg-gray-700 text-white p-3 rounded-lg focus:ring-2 focus:ring-purple-500 border-none" required />
            </div>
            <div className="grid grid-cols-2 gap-4">
                 <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">Start Time</label>
                    <input type="time" name="startTime" value={formData.startTime} onChange={handleChange} className="w-full bg-gray-700 text-white p-3 rounded-lg focus:ring-2 focus:ring-purple-500 border-none" />
                </div>
                 <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">End Time</label>
                    <input type="time" name="endTime" value={formData.endTime} onChange={handleChange} className="w-full bg-gray-700 text-white p-3 rounded-lg focus:ring-2 focus:ring-purple-500 border-none" />
                </div>
            </div>
             <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Color Tag</label>
                <div className="flex flex-wrap gap-3">
                    {colorKeys.map(color => (
                        <button type="button" key={color} onClick={() => setFormData({...formData, color})} className={`w-10 h-10 rounded-full ${colorThemes[color].bg} transition-transform transform hover:scale-110 ${formData.color === color ? 'ring-2 ring-offset-2 ring-offset-gray-800 ring-white' : ''}`}></button>
                    ))}
                </div>
            </div>
            <div className="flex justify-end gap-4 pt-4">
                <button type="button" onClick={onCancel} className="px-6 py-2 rounded-lg text-gray-300 bg-gray-700 hover:bg-gray-600 transition-colors">Cancel</button>
                <button type="submit" className="px-6 py-2 rounded-lg text-white bg-purple-600 hover:bg-purple-700 transition-colors font-semibold">{event.id ? 'Save Changes' : 'Create Event'}</button>
            </div>
        </form>
    );
};

const EventView = ({ event, onDelete, onEdit }) => {
    const theme = colorThemes[event.color] || colorThemes.blue;

    const formattedDate = new Date(event.date + 'T00:00:00').toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });

    return (
        <div className="space-y-6">
            <div className={`p-4 rounded-t-2xl ${theme.bg}`}>
                <h2 className="text-2xl font-bold text-white">{event.title}</h2>
            </div>
            <div className="px-4">
                <p className="text-gray-300 text-lg">{formattedDate}</p>
                {(event.startTime || event.endTime) && (
                    <p className="text-gray-400">{event.startTime} {event.startTime && event.endTime && ' - '} {event.endTime}</p>
                )}
            </div>
            <div className="flex justify-end gap-4 pt-4 px-4">
                <button onClick={() => onDelete(event.id)} className="p-3 rounded-lg text-gray-400 hover:bg-red-500 hover:text-white transition-colors"><Trash2/></button>
                <button onClick={() => onEdit(event)} className="p-3 rounded-lg text-gray-400 hover:bg-gray-600 hover:text-white transition-colors"><Edit/></button>
            </div>
        </div>
    );
};

