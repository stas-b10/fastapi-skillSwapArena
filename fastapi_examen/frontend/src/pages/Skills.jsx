import React, { useEffect, useState } from "react";
import axios from "axios";
import SkillCard from "../components/SkillCard";

const API_URL = "http://localhost:8000";

function Skills() {
  const [skills, setSkills] = useState([]);

  const loadSkills = async () => {
    try {
      const res = await axios.get(`${API_URL}/skills`);
      setSkills(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadSkills();
  }, []);

  const deleteSkill = async (id) => {
    try {
      await axios.delete(`${API_URL}/skills/${id}`);
      loadSkills();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {skills.map((skill) => (
        <SkillCard key={skill.id} skill={skill} onDelete={deleteSkill} />
      ))}
    </div>
  );
}

export default Skills;
