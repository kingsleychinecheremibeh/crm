import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import CRMProvider from "./context/CRMProvider.jsx";
import Layout from "./components/Layout.jsx";
import Dashboard from "./components/Dashboard.jsx";
import ContactList from"./components/contacts/ContactList.jsx";
import ContactDetails from "./components/contacts/ContactDetails.jsx";
import PipelinePage from "./components/PipeLine/PipeLinePage.jsx";
import Settings from "./components/Settings.jsx";

function App() {
  return (
    <CRMProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/contacts" element={<ContactList />} />
            <Route path="/contacts/:id" element={<ContactDetails />} />
            <Route path="/pipeline" element={<PipelinePage />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </Layout>
      </Router>
    </CRMProvider>
  )
}

export default App;

