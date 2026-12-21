
function StudentCard(props) {
  return (
    <>
      <style>{`
        .student-card {
          width: 500px;
          padding: 28px;
          border-radius: 20px;
          background: linear-gradient(135deg, #172554, #312e81);
          color: white;
          text-align: center;
          font-family: Arial, sans-serif;
          box-shadow: 0 12px 30px rgba(0,0,0,0.2);
          transition: 0.3s;
          
        }
        .student-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 15px 35px rgba(49,46,129,0.3);
        }
        .card-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .badge {
          background: #6366f1;
          padding: 7px 13px;
          border-radius: 20px;
          font-size: 11px;
          letter-spacing: 1px;
        }
        .avatar {
          width: 80px;
          height: 80px;
          margin: 25px auto 15px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: linear-gradient(135deg, #38bdf8, #818cf8);
          font-size: 32px;
          font-weight: bold;
        }
        .student-card h2 {
          margin: 10px 0 5px;
        }
        .subtitle {
          color: #cbd5e1;
          font-size: 13px;
        }
        .details {
          display: flex;
          gap: 12px;
          margin: 25px 0;
        }
        .detail-box {
          flex: 1;
          padding: 15px 8px;
          background: rgba(255,255,255,0.1);
          border-radius: 12px;
        }
        .detail-box span {
          color: #cbd5e1;
          font-size: 12px;
        }
        .detail-box h3 {
          font-size: 15px;
          margin-bottom: 0;
        }
        .profile-btn {
          width: 100%;
          padding: 13px;
          border: none;
          border-radius: 10px;
          background: #38bdf8;
          color: #172554;
          font-weight: bold;
          cursor: pointer;
          transition: 0.3s;
        }
        .profile-btn:hover {
          background: white;
        }
      `}</style>
      <div className="student-card">
        <div className="card-top">
          <span className="badge">STUDENT</span>
          <span>🎓</span>
        </div>
        <div className="avatar">
          {props.name?.charAt(0).toUpperCase()}
        </div>
        <h2>{props.name}</h2>
        <p className="subtitle">Student Profile</p>
        <div className="details">
          <div className="detail-box">
            <span>AGE</span>
            <h3>{props.age}</h3>
          </div>
          <div className="detail-box">
            <span>COURSE</span>
            <h3>{props.course}</h3>
          </div>
        </div>
        <button className="profile-btn">
          View Profile →
        </button>
      </div>
    </>
  );
}
export default StudentCard;