# 🥁 Interactive Multimedia Web Audio Drum Kit

A hardware-accelerated, event-driven audio synthesis interface that bridges physical keyboard key streams and click vectors with high-fidelity browser audio channels.

### 🔗 Links
- **Live Demo URL:** https://alexandredark-glitch.github.io/Drum-Kit-project
- **Source Code:** https://github.com/Alexandredark-glitch/Drum-Kit-project

### 🛠️ Built With
<div align="left">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
</div>

### 🚀 Key Technical Highlights

- **Low-Latency Audio Reset Pipelines:** Handled native `HTMLAudioElement` playhead tracking variables by aggressively zeroing out timestamps (`audio.currentTime = 0`) inside event threads, ensuring zero playback latency during quick, repetitive user inputs.
- **Relational Data Attribute Binding:** Utilized HTML5 `data-*` attributes to declare explicit relationships between interactive click triggers, keyboard event registers (`event.keyCode`), and target media elements without creating bloated conditional trees.
- **Unified Range Selector Audio Feeds:** Mapped input streams from a specialized range input node to dynamically sweep across collection matrices (`querySelectorAll("audio")`) to synchronize document master volume levels.
- **Microsecond State Animation Cleansing:** Combined high-precision class mutations with microsecond timeouts (`70ms`) matched perfectly against layout transition rules (`transition: all 0.07s ease`) to yield snapping, realistic physical-key bounce responses.
