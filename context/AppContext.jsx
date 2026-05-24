import React, { createContext, useState, useEffect } from "react";
import { ENDPOINTS } from "../src/config";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [userRole, setUserRole] = useState(null);
  const [userId, setUserId] = useState(null);

  const [profileData, setProfileData] = useState({
    user: { name: "", email: "" },
    mbti: "Complete Test"
  });

  const [traitMetrics, setTraitMetrics] = useState({
    ego: 0,
    empati: 0,
    logika: 0,
    impulsif: 0,
    overthinking: 0,
    fokus: 0
  });

  const [history, setHistory] = useState([]);
  const [scenarios, setScenarios] = useState([]);

  const loginUser = (userData) => {
    setProfileData((prev) => ({
      ...prev,
      user: userData
    }));

    setUserId(userData.id);
  };

  const fetchScenarios = async () => {
    try {
      const res = await fetch(ENDPOINTS.getUserScenarios);
      const text = await res.text();

      console.log("SCENARIOS:", text);

      const json = JSON.parse(text);

      const mapped = json.map((q) => ({
        id: q.id,
        category: q.category,
        description: q.context,
        choices: q.options.map((o) => ({
          id: o.id,
          text: o.option_text,
          ego_effect: Number(o.ego_effect || 0),
          empati_effect: Number(o.empati_effect || 0),
          logika_effect: Number(o.logika_effect || 0),
          impulsif_effect: Number(o.impulsif_effect || 0),
          overthinking_effect: Number(o.overthinking_effect || 0),
          fokus_effect: Number(o.fokus_effect || 0)
        }))
      }));

      setScenarios(mapped);
    } catch (err) {
      console.log("FETCH SCENARIOS ERROR:", err);
    }
  };

  const fetchHistory = async () => {
    if (!userId) return;

    try {
      const res = await fetch(
        `${ENDPOINTS.getHistory}?user_id=${userId}`
      );

      const text = await res.text();
      const json = JSON.parse(text);

      setHistory(json || []);
    } catch (err) {
      console.log("FETCH HISTORY ERROR:", err);
    }
  };

  const handleUserChoiceSubmit = async (
    scenarioId,
    choiceObj
  ) => {
    try {
      const formData = new FormData();

      formData.append("user_id", userId);
      formData.append("scenario_id", scenarioId);
      formData.append(
        "selected_option",
        choiceObj.text
      );

      const res = await fetch(
        ENDPOINTS.choose,
        {
          method: "POST",
          body: formData
        }
      );

      const text = await res.text();

      console.log("SUBMIT:", text);

      const json = JSON.parse(text);

      if (json.success) {
        setTraitMetrics((prev) => ({
          ego:
            prev.ego +
            choiceObj.ego_effect,
          empati:
            prev.empati +
            choiceObj.empati_effect,
          logika:
            prev.logika +
            choiceObj.logika_effect,
          impulsif:
            prev.impulsif +
            choiceObj.impulsif_effect,
          overthinking:
            prev.overthinking +
            choiceObj.overthinking_effect,
          fokus:
            prev.fokus +
            choiceObj.fokus_effect
        }));

        fetchHistory();
      }
    } catch (err) {
      console.log("SUBMIT ERROR:", err);
    }
  };

  useEffect(() => {
    if (userId) {
      fetchHistory();
    }
  }, [userId]);

  return (
    <AppContext.Provider
      value={{
        profileData,
        setProfileData,
        loginUser,

        traitMetrics,
        scenarios,
        history,

        handleUserChoiceSubmit,

        userRole,
        setUserRole,

        isDarkMode,
        setIsDarkMode,

        userId
      }}
    >
      {children}
    </AppContext.Provider>
  );
};