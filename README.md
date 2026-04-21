# UniPortal | Advanced College Notice Board System

A high-fidelity, professional college notice board solution designed for a campus ecosystem of 5,000+ students. 

## 🚀 Overview
UniPortal centralizes academic, examination, and placement announcements into a single, high-performance web interface. Built with a focus on professional aesthetics and rapid information delivery, it replaces legacy physical notice boards with a smart, searchable, and real-time digital alternative.

## ✨ Key Features
- **Smart Filtering:** Real-time search and category-based filtering (Academic, Exam, Placement).
- **Admin Publication Suite:** Streamlined modal interface for staff to post and manage notices instantly.
- **Urgent Notification System:** Visual indicators and a dedicated notification center for critical alerts.
- **Enterprise UI:** Professional "Slate-Navy" theme with full Dark Mode support and keyboard shortcuts (CMD+K).
- **Responsive Architecture:** Optimized for both desktop portals and mobile viewing.

## 🛠 Project Structure
- `index.html`: Modern university-themed structural layout.
- `style.css`: Professional CSS design system using variables and glassmorphism.
- `app.js`: Interactive logic for notice rendering, filtering, and admin workflows.
- `college_notice_board_design.md`: The original architectural blueprint for the system.

## 🏗 System Design Specifications
The system is architected for:
- **Scalability:** Horizontal scaling behind an AWS ALB.
- **Speed:** Redis caching layer for heavy read traffic (Notice Feeds).
- **Storage:** Hybrid PostgreSQL (Metadata) + S3 (Large Attachments) strategy.
- **Delivery:** Push-based updates via Firebase Cloud Messaging (FCM).

---
*Developed as part of the System Design Prototype series.*
