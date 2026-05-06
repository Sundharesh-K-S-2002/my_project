// "use client";

// import { useEffect } from "react";
// import AOS from "aos";
// import "aos/dist/aos.css";
// import Link from "next/link";

// export default function Home() {
//   useEffect(() => {
//     AOS.init({
//       duration: 700,
//       once: false,
//       mirror: false,
//       offset: 30,
//       easing: 'ease-out-quad'
//     });

//     const dashboard = document.querySelector('.dashboard-mock');
//     if (dashboard) {
//       const handleMouseEnter = () => {
//         dashboard.style.transform = 'scale(1.01)';
//       };
//       const handleMouseLeave = () => {
//         dashboard.style.transform = 'scale(1)';
//       };
      
//       dashboard.addEventListener('mouseenter', handleMouseEnter);
//       dashboard.addEventListener('mouseleave', handleMouseLeave);

//       return () => {
//         dashboard.removeEventListener('mouseenter', handleMouseEnter);
//         dashboard.removeEventListener('mouseleave', handleMouseLeave);
//       };
//     }
//   }, []);

//   useEffect(() => {
//     const scrollBtn = document.getElementById('scrollTopBtn');

//     const handleScroll = () => {
//       if (window.scrollY > 500 && scrollBtn) {
//         scrollBtn.classList.add('show');
//       } else if (scrollBtn) {
//         scrollBtn.classList.remove('show');
//       }
//     };

//     const handleClick = () => {
//       window.scrollTo({ top: 0, behavior: 'smooth' });
//     };

//     if (scrollBtn) {
//       window.addEventListener('scroll', handleScroll);
//       scrollBtn.addEventListener('click', handleClick);

//       return () => {
//         window.removeEventListener('scroll', handleScroll);
//         scrollBtn.removeEventListener('click', handleClick);
//       };
//     }
//   }, []);

//   return (
//     <>
//       <nav className="navbar">
//         <div className="logo">
//           <i className="fas fa-shield-alt"></i> SecureVDR
//         </div>
//         <div className="nav-links">
//           <a href="/login" className="btn-outline" style={{ padding: "8px 20px" }}>Login</a>
//           <Link href="/roles/super_admin/register" className="btn-outline" style={{ padding: "8px 20px" }}>Register</Link>
//         </div>
//       </nav>

//       <section className="hero">
//         <div className="hero-text" data-aos="fade-right" data-aos-duration="800">
//           <h1>Secure Your Business Data with Smart VDR Platform</h1>
//           <p>IPO, Due Diligence, Legal Docs — All in One Place. Enterprise-grade security meets intelligent collaboration.</p>
//           <div className="hero-buttons">
//             <button className="btn-primary">Get Started <i className="fas fa-arrow-right"></i></button>
//             <button className="btn-outline">Request Demo <i className="fas fa-play"></i></button>
//           </div>
//         </div>
//         <div className="hero-animation" data-aos="fade-left" data-aos-duration="800">
//           <div className="card-stack">
//             <div className="card-icon card1 floating-card">
//               <i className="fas fa-folder-open"></i>
//               <p>Due Diligence</p>
//             </div>
//             <div className="card-icon card2 floating-card-delayed">
//               <i className="fas fa-lock"></i>
//               <p>Watermark Active</p>
//             </div>
//             <div className="card-icon card3 floating-card">
//               <i className="fas fa-chart-line"></i>
//               <p>Analytics</p>
//             </div>
//           </div>
//         </div>
//       </section>

//       <section className="container-padding" data-aos="fade-up">
//         <h2 className="section-title">Powerful Features for Modern Data Rooms</h2>
//         <div className="features-grid">
//           <div className="feature-card" data-aos="zoom-in" data-aos-delay="50">
//             <i className="fas fa-fingerprint"></i>
//             <h3>🔐 Secure Authentication</h3>
//             <p>SSO, MFA & granular access.</p>
//           </div>
//           <div className="feature-card" data-aos="zoom-in" data-aos-delay="100">
//             <i className="fas fa-folder-tree"></i>
//             <h3>📁 Data Rooms</h3>
//             <p>Organize files with drag & drop.</p>
//           </div>
//           <div className="feature-card" data-aos="zoom-in" data-aos-delay="150">
//             <i className="fas fa-users-cog"></i>
//             <h3>👥 User Permissions</h3>
//             <p>Role-based, fine-grained controls.</p>
//           </div>
//           <div className="feature-card" data-aos="zoom-in" data-aos-delay="200">
//             <i className="fas fa-chart-pie"></i>
//             <h3>📊 Analytics Dashboard</h3>
//             <p>Track views, downloads & heatmaps.</p>
//           </div>
//           <div className="feature-card" data-aos="zoom-in" data-aos-delay="250">
//             <i className="fas fa-history"></i>
//             <h3>🧾 Audit Logs</h3>
//             <p>Complete traceability & compliance.</p>
//           </div>
//           <div className="feature-card" data-aos="zoom-in" data-aos-delay="300">
//             <i className="fas fa-comments"></i>
//             <h3>💬 Q&A Collaboration</h3>
//             <p>Secure internal Q&A module.</p>
//           </div>
//         </div>
//       </section>

//       <section className="container-padding bg-soft">
//         <h2 className="section-title">How It Works — Simple 5 Steps</h2>
//         <div className="steps-container">
//           <div className="step-item" data-aos="flip-up" data-aos-delay="0">
//             <div className="step-number">1</div>
//             <h4>Register Company</h4>
//             <p>Sign up & verify business</p>
//           </div>
//           <div className="step-item" data-aos="flip-up" data-aos-delay="100">
//             <div className="step-number">2</div>
//             <h4>Get Approval</h4>
//             <p>Fast KYC & onboarding</p>
//           </div>
//           <div className="step-item" data-aos="flip-up" data-aos-delay="200">
//             <div className="step-number">3</div>
//             <h4>Create Data Room</h4>
//             <p>Upload & organize</p>
//           </div>
//           <div className="step-item" data-aos="flip-up" data-aos-delay="300">
//             <div className="step-number">4</div>
//             <h4>Invite Users</h4>
//             <p>Add investors, admins</p>
//           </div>
//           <div className="step-item" data-aos="flip-up" data-aos-delay="400">
//             <div className="step-number">5</div>
//             <h4>Securely Share</h4>
//             <p>Watermarked & expirable</p>
//           </div>
//         </div>
//       </section>

//       <section className="container-padding" data-aos="fade-up" data-aos-offset="100">
//         <h2 className="section-title">Real-Time Analytics Dashboard</h2>
//         <div className="dashboard-mock">
//           <div className="mock-header">
//             <span><i className="fas fa-chart-simple"></i> Data Room Insights</span>
//             <span><i className="fas fa-download"></i> Export logs</span>
//           </div>
//           <div className="mock-chart">
//             <div className="chart-card-views" data-aos="fade-right" data-aos-delay="80">
//               <i className="fas fa-eye"></i> <strong>1,284</strong> <span style={{fontSize:"0.8rem"}}>views</span>
//               <div style={{background:"#bae6fd", height:"8px", width:"70%", marginTop:"10px", borderRadius:"10px"}}></div>
//             </div>
//             <div className="chart-card-users" data-aos="fade-up" data-aos-delay="150">
//               <i className="fas fa-user-check"></i> <strong>42</strong> active users
//             </div>
//             <div className="chart-card-docs" data-aos="fade-left" data-aos-delay="220">
//               <i className="fas fa-file-alt"></i> <strong>2.3k</strong> documents
//             </div>
//           </div>
//           <div style={{marginTop: "20px", background: "#eef2ff", borderRadius: "20px", padding: "12px", textAlign:"center"}} data-aos="zoom-in">
//             <i className="fas fa-chart-line"></i>{" Document activity heatmap  |  Watermarked previews active"}
//           </div>
//           <div style={{marginTop: "15px", fontSize:"0.8rem", textAlign:"center", color:"#475569"}} data-aos="fade-up">
//             Live audit trail & permission matrix
//           </div>
//         </div>
//       </section>

//       <section className="container-padding bg-soft">
//         <h2 className="section-title">Granular Roles & Access Control</h2>
//         <div className="roles-cards">
//           <div className="role-card" data-aos="flip-left" data-aos-delay="0">
//             <i className="fas fa-building"></i>
//             <h3>Company Owner</h3>
//             <p>Full governance & master keys</p>
//           </div>
//           <div className="role-card" data-aos="flip-left" data-aos-delay="100">
//             <i className="fas fa-crown"></i>
//             <h3>Super Admin</h3>
//             <p>Platform-wide settings, audit</p>
//           </div>
//           <div className="role-card" data-aos="flip-left" data-aos-delay="200">
//             <i className="fas fa-user-tie"></i>
//             <h3>Admin</h3>
//             <p>Manage rooms & users</p>
//           </div>
//           <div className="role-card" data-aos="flip-left" data-aos-delay="300">
//             <i className="fas fa-user-friends"></i>
//             <h3>External User</h3>
//             <p>View-only + watermark</p>
//           </div>
//         </div>
//       </section>

//       <section className="container-padding">
//         <h2 className="section-title">What Our Clients Say</h2>
//         <div className="testimonial-grid">
//           <div className="testimonial-card" data-aos="fade-right" data-aos-duration="600">
//             <div className="stars">
//               <i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i>
//             </div>
//             <p>"SecureVDR reduced our M&A document prep time by 50%. The watermarking and audit logs are unmatched."</p>
//             <h4 style={{marginTop: "20px"}}>— Jessica Wu, VP at Meridian</h4>
//           </div>
//           <div className="testimonial-card" data-aos="fade-up" data-aos-duration="600" data-aos-delay="100">
//             <div className="stars">
//               <i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i>
//             </div>
//             <p>"Finally a VDR that combines enterprise security with a modern UI. Our legal team loves the Q&A module."</p>
//             <h4 style={{marginTop: "20px"}}>— David O'Brian, General Counsel</h4>
//           </div>
//           <div className="testimonial-card" data-aos="fade-left" data-aos-duration="600" data-aos-delay="200">
//             <div className="stars">
//               <i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i>
//             </div>
//             <p>"Best decision for our Series B fundraising. Real-time analytics helped us track investor interest."</p>
//             <h4 style={{marginTop: "20px"}}>— Priya Mehta, CFO at StellarTech</h4>
//           </div>
//         </div>
//       </section>

//       <section className="container-padding bg-soft">
//         <h2 className="section-title">Military‑Grade Security Stack</h2>
//         <div className="security-stack">
//           <div className="security-card" data-aos="zoom-in-right">
//             <i className="fas fa-fingerprint"></i>
//             <h3>🔒 Dynamic Watermarking</h3>
//             <p>Prevent leaks with user-specific watermarks</p>
//           </div>
//           <div className="security-card" data-aos="zoom-in">
//             <i className="fas fa-list-ul"></i>
//             <h3>📋 Activity Tracking</h3>
//             <p>Every view, print, download logged</p>
//           </div>
//           <div className="security-card" data-aos="zoom-in-left">
//             <i className="fas fa-shield-virus"></i>
//             <h3>🔐 End‑to‑End Encryption</h3>
//             <p>AES-256 + TLS 1.3, secure vaults</p>
//           </div>
//           <div className="security-card" data-aos="zoom-in-left">
//             <i className="fas fa-file-signature"></i>
//             <h3>📄 NDA enforcement</h3>
//             <p>Customizable legal agreements</p>
//           </div>
//         </div>
//       </section>

//       <section className="container-padding">
//         <h2 className="section-title">Trusted & Compliant Worldwide</h2>
//         <div className="badge-container" data-aos="fade-up">
//           <div className="badge-item" data-aos="flip-down" data-aos-delay="0">
//             <i className="fas fa-shield-alt"></i> SOC 2 Type II
//           </div>
//           <div className="badge-item" data-aos="flip-down" data-aos-delay="100">
//             <i className="fas fa-euro-sign"></i> GDPR Compliant
//           </div>
//           <div className="badge-item" data-aos="flip-down" data-aos-delay="200">
//             <i className="fas fa-laptop-code"></i> ISO 27001
//           </div>
//           <div className="badge-item" data-aos="flip-down" data-aos-delay="300">
//             <i className="fas fa-cloud-upload-alt"></i> HIPAA Ready
//           </div>
//         </div>
//       </section>

//       <section className="container-padding bg-soft">
//         <h2 className="section-title">Flexible Plans for Every Business</h2>
//         <div className="pricing-grid">
//           <div className="price-card" data-aos="fade-up" data-aos-delay="0">
//             <h3>Basic</h3>
//             <div className="price">$249</div>
//             <p>/month</p>
//             <ul>
//               <li><i className="fas fa-check-circle"></i> Up to 5 users</li>
//               <li><i className="fas fa-check-circle"></i> 50 GB storage</li>
//               <li><i className="fas fa-check-circle"></i> Basic analytics</li>
//             </ul>
//             <button className="btn-outline">Get Basic</button>
//           </div>
//           <div className="price-card popular" data-aos="fade-up" data-aos-delay="150">
//             <h3>Pro <span className="popular-badge">Popular</span></h3>
//             <div className="price">$599</div>
//             <p>/month</p>
//             <ul>
//               <li><i className="fas fa-check-circle"></i> Unlimited users</li>
//               <li><i className="fas fa-check-circle"></i> 500 GB + advanced logs</li>
//               <li><i className="fas fa-check-circle"></i> Audit & watermarks</li>
//             </ul>
//             <button className="btn-primary">Start Pro</button>
//           </div>
//           <div className="price-card" data-aos="fade-up" data-aos-delay="300">
//             <h3>Enterprise</h3>
//             <div className="price">Custom</div>
//             <p>Tailored solutions</p>
//             <ul>
//               <li><i className="fas fa-check-circle"></i> SSO + API access</li>
//               <li><i className="fas fa-check-circle"></i> Dedicated support</li>
//               <li><i className="fas fa-check-circle"></i> Compliance (GDPR/SOC2)</li>
//             </ul>
//             <button className="btn-outline">Contact Sales</button>
//           </div>
//         </div>
//       </section>

//       <footer>  
//         <div className="footer-content">
//           <div className="footer-grid">
//             <div className="footer-section">
//               <h3 style={{color:"white"}}><i className="fas fa-shield-alt"></i> SecureVDR</h3>
//               <p style={{marginTop: "12px"}}>Enterprise Data Rooms <br/>with next-gen security.</p>
//             </div>
//             <div className="footer-section">
//               <h4>Product</h4>
//               <p>Features</p>
//               <p>Security</p>
//               <p>Pricing</p>
//               <p>API</p>
//             </div>
//             <div className="footer-section">
//               <h4>Resources</h4>
//               <p>Help Center</p>
//               <p>Webinars</p>
//               <p>Compliance</p>
//               <p>Blog</p>
//             </div>
//             <div className="footer-section">
//               <h4>Contact</h4>
//               <p><i className="fas fa-envelope"></i> hello@securevdr.com</p>
//               <p><i className="fas fa-phone-alt"></i> +1 (888) 452-8637</p>
//               <div className="social-icons">
//                 <i className="fab fa-linkedin"></i>
//                 <i className="fab fa-twitter"></i>
//                 <i className="fab fa-github"></i>
//               </div>
//             </div>
//           </div>
//           <div className="footer-bottom">
//             &copy; 2026 SecureVDR — All rights reserved. Data protection at its core.
//           </div>
//         </div>
//       </footer>

//       <div className="scroll-top" id="scrollTopBtn">
//         <i className="fas fa-arrow-up"></i>
//       </div>
//     </>
//   );
// }


export default function Page() {
  return (
    <div className="bg-red-500 p-4 text-white">
      Tailwind is working!
    </div>
  );
}