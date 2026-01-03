
import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';

const NotificationContext = createContext();

export const useNotifications = () => useContext(NotificationContext);

const initialNotifications = {
    student: [
        { id: 1, title: "Live class starting soon", description: "Your 'Advanced Mathematics' class is starting in 10 minutes.", time: "5m ago", read: false },
        { id: 2, title: "New assignment uploaded", description: "'Calculus Problem Set' has been uploaded.", time: "1h ago", read: true },
    ],
    teacher: [
        { id: 1, title: "Assignment Submissions", description: "You have 5 new submissions for 'Physics Lab Report'.", time: "2h ago", read: false },
        { id: 2, title: "Staff Meeting Reminder", description: "Monthly staff meeting is scheduled for 3 PM today.", time: "4h ago", read: true },
    ],
    admin: [
        { id: 1, title: "New Teacher Onboarded", description: "Ms. Sunita Sharma has joined the Science department.", time: "1d ago", read: false },
        { id: 2, title: "Announcement: Holiday", description: "Your announcement about the upcoming holiday has been sent.", time: "2d ago", read: true },
    ]
};

export const NotificationProvider = ({ children }) => {
    const { user } = useAuth();
    const [notifications, setNotifications] = useState([]);

    useEffect(() => {
        if (user?.role) {
            try {
                const storedNotifications = localStorage.getItem(`notifications_${user.id}`);
                if (storedNotifications) {
                    setNotifications(JSON.parse(storedNotifications));
                } else {
                    setNotifications(initialNotifications[user.role] || []);
                }
            } catch (error) {
                setNotifications(initialNotifications[user.role] || []);
            }
        } else {
            setNotifications([]);
        }
    }, [user]);

    useEffect(() => {
        if (user?.id && notifications.length > 0) {
            localStorage.setItem(`notifications_${user.id}`, JSON.stringify(notifications));
        }
    }, [notifications, user]);

    useEffect(() => {
        if (!user?.role) return;

        const interval = setInterval(() => {
            let newNotification;
            const randomId = Date.now();
            if (user.role === 'admin') {
                newNotification = { id: randomId, title: "System Health Alert", description: "Server performance is optimal.", time: "1m ago", read: false };
            } else if (user.role === 'teacher') {
                newNotification = { id: randomId, title: "New Student Question", description: "A student asked a question in 'Physics Fundamentals'.", time: "1m ago", read: false };
            } else {
                newNotification = { id: randomId, title: "Grades Updated", description: "Your grade for 'Essay on Shakespeare' has been updated.", time: "1m ago", read: false };
            }
            addNotification(newNotification);
        }, 30000);

        return () => clearInterval(interval);
    }, [user]);

    const addNotification = (notification) => {
        setNotifications(prev => [notification, ...prev].slice(0, 20));
    };

    const markAsRead = (id) => {
        setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
    };

    const markAllAsRead = () => {
        setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    };

    const value = { notifications, addNotification, markAsRead, markAllAsRead };

    return (
        <NotificationContext.Provider value={value}>
            {children}
        </NotificationContext.Provider>
    );
};
