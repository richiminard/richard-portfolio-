import React from 'react';
import Todo from './Todo';
import Calculator from './Calculator';

export default function WebSection() {
  return (
    <section id="web">
      <div className="section-head">
        <div className="section-num">WEB DESIGN</div>
        <h2>Sites that work as hard as you do</h2>
        <p>Hand-coded with HTML, CSS and JavaScript — no drag-and-drop shortcuts. Try the live demos below.</p>
      </div>

      <div className="skills-list">
        <div className="skill-tag">HTML5</div><div className="skill-tag">CSS3</div><div className="skill-tag">JavaScript</div>
        <div className="skill-tag">Responsive Design</div><div className="skill-tag">Flexbox / Grid</div>
      </div>

      <div className="demo-card">
        <h3>Task Manager</h3>
        <p className="desc">A working to-do app — add, complete, delete. Vanilla JS, no frameworks.</p>
        <div className="demo-stage">
          <Todo />
        </div>
      </div>

      <div className="demo-card">
        <h3>Calculator</h3>
        <p className="desc">A working calculator — demonstrates JS logic and event handling.</p>
        <div className="demo-stage">
          <Calculator />
        </div>
      </div>
    </section>
  );
}
