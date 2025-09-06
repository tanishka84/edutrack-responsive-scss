// src/pages/Dashboard/Dashboard.jsx 

import Container1 from '../../containers/Container1/Container1';
import Container2 from '../../containers/Container2/Container2';
import Container3 from '../../containers/Container3/Container3';
import Container4 from '../../containers/Container4/Container4';
import Container5 from '../../containers/Container5/Container5';
import Container6 from '../../containers/Container6/Container6';
import contentData from '../../data/content.json';

const Dashboard = () => {
  return (
    <main className="containers-grid">
      <Container1 data={contentData.container1} />
      <Container2 data={contentData.container2} />
      <Container3 data={contentData.container3} />
      <Container4 data={contentData.container4} />
      <Container5 data={contentData.container5} />
      <Container6 data={contentData.container6} />
    </main>
  );
};

export default Dashboard;