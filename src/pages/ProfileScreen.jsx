import './ProfileScreen.css';

export default function ProfileScreen() {
  return (
    <div className="profile-screen">
      <div className="profile-header">
        <h1>Account Settings</h1>
      </div>

      <div className="profile-card">
        <div className="profile-top">
          <div className="avatar-wrap">
            <img
              className="avatar"
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=faces"
              alt="Marry Doe"
            />
            <span className="camera-badge">📷</span>
          </div>
          <div className="profile-info">
            <h2>Marry Doe</h2>
            <p>Marry@Gmail.Com</p>
          </div>
        </div>

        <p className="profile-bio">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing
          Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut
          Labore Et Dolore Magna Aliquyam Erat, Sed Diam
        </p>
      </div>
    </div>
  );
}
