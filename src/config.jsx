export const API_BASE_URL = "http://192.168.100.122/evolvix";

export const ENDPOINTS = {
  // === AUTH ENDPOINTS ===
  login: `${API_BASE_URL}/auth/login.php`,
  register: `${API_BASE_URL}/auth/register.php`, 

  // === USER ENDPOINTS ===
  getProfile: `${API_BASE_URL}/user/get_profile.php`, 
  choose: `${API_BASE_URL}/user/choose.php`,
  getScenarios: `${API_BASE_URL}/user/get_scenarios.php`,
  getHistory: `${API_BASE_URL}/user/get_history.php`,
  getHistoryDetail: `${API_BASE_URL}/user/get_history_detail.php`,
  getPersonality: `${API_BASE_URL}/user/get_personality.php`,

  // === ADMIN ENDPOINTS ===
  adminAddChoice: `${API_BASE_URL}/admin/add_choice.php`,
  adminAddScenario: `${API_BASE_URL}/admin/add_scenario.php`,
  adminEditScenario: `${API_BASE_URL}/admin/edit_scenario.php`,
  adminDeleteScenario: `${API_BASE_URL}/admin/delete_scenario.php`,
  adminGetChoice: `${API_BASE_URL}/admin/get_choice.php`,
  adminGetScenarios: `${API_BASE_URL}/admin/get_scenarios.php`,
  adminGetChoiceByScenario: `${API_BASE_URL}/admin/get_choice_by_scenario.php`,
};
