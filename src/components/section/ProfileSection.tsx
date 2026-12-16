import ProfileImage from "../../assets/GambarProfile.png";

export default function ProfileSection() {
  return (
    <section id="profile" className="profile-section">
      <div className="profile-container">
        {/* Layout untuk header */}
        <div className="profile-header">
          <h2 className="section-heading">PROFILE</h2>
          <p className="section-subtitle">
            I&apos;m a creative multitasking developer
          </p>
        </div>

        {/* Layout untuk profile grid - 3 bagian: about me, foto, details */}
        <div className="wrapper-grid">
          <div className="grid01">
            <h3>About Me</h3>
            <p>
              I am an allround web developer. I am a senior programmer with good
              knowledge of front-end techniques. Vitae sapien pellentesque
              habitant morbi tristique senectus et. Aenean sed adipiscing diam
              donec adipiscing tristique risus.
            </p>
          </div>

          <div className="grid02">
            <img
              src={ProfileImage}
              alt="Foto profil Alfad Indrawan"
              className="profile-image"
            />
          </div>

          <div className="grid03">
            <h3>Details</h3>
            <div className="profile-details">
              <p>
                <strong>Name:</strong> Alfad Indrawan
              </p>
              <p>
                <strong>Age:</strong> 26 years
              </p>
              <p>
                <strong>Location:</strong> Btn Tabariah G10
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
