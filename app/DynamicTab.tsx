"use client";
import { useState } from "react";
import { Tab, Tabs } from "react-bootstrap";
import Cards from "./Cards";
import { Container } from "react-bootstrap";
import { data } from "./Data";
function DynamicTab() {
  const [activeTab, setActiveTab] = useState("home");
  const filteredData = data.filter(
    (item) => item.type.toLowerCase() === activeTab.toLowerCase()
  );
  return (
    <Container>
      <Tabs
        defaultActiveKey={activeTab}
        id="uncontrolled-tab-example"
        className="mb-3"
        onSelect={(k) => setActiveTab(k || "home")}
      >
        <Tab eventKey="home" title="Home">
          <Cards data={filteredData} />
        </Tab>
        <Tab eventKey="profile" title="Profile">
          <Cards data={filteredData} />
        </Tab>
        <Tab eventKey="contact" title="Contact">
          <Cards data={filteredData} />
        </Tab>
      </Tabs>
    </Container>
  );
}

export default DynamicTab;
