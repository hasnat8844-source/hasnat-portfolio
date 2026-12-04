function ProfileVisual() {
  return (
    <figure className="profile-visual code-visual">
      <div className="visual-topline">
        <span>MODEL WORKFLOW / ILLUSTRATIVE</span>
        <span>PYTHON · SCIKIT-LEARN</span>
      </div>
      <div className="code-window">
        <div className="code-window-bar">
          <span className="code-window-lights" aria-hidden="true"><i /><i /><i /></span>
          <span>model_workflow.py</span>
          <span className="code-window-state">NOTEBOOK STUDY</span>
        </div>
        <div className="code-window-content" role="img" aria-label="Illustrative Python machine-learning workflow">
          <p className="code-window-label"># supervised classification / example</p>
          <div className="code-line"><span>01</span><code><b>from</b> sklearn.ensemble <b>import</b> RandomForestClassifier</code></div>
          <div className="code-line"><span>02</span><code><b>from</b> sklearn.model_selection <b>import</b> train_test_split</code></div>
          <div className="code-line"><span>03</span><code>&nbsp;</code></div>
          <div className="code-line"><span>04</span><code>X_train, X_test, y_train, y_test = train_test_split(X, y)</code></div>
          <div className="code-line"><span>05</span><code>&nbsp;</code></div>
          <div className="code-line"><span>06</span><code>model = RandomForestClassifier()</code></div>
          <div className="code-line"><span>07</span><code>model.fit(X_train, y_train)</code></div>
          <div className="code-line"><span>08</span><code>predictions = model.predict(X_test)</code></div>
        </div>
      </div>
      <span className="visual-tech-tag visual-tech-tag-top">TensorFlow</span>
      <span className="visual-tech-tag visual-tech-tag-side">OpenCV</span>
      <span className="visual-tech-tag visual-tech-tag-bottom">PyTorch</span>
      <figcaption className="profile-caption">
        <span className="profile-caption-label">A PRACTICAL APPROACH</span>
        <strong>From data to a documented experiment.</strong>
      </figcaption>
      <span className="profile-index">FIG. 01</span>
    </figure>
  )
}

export default ProfileVisual
