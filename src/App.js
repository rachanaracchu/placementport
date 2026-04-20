import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './Component/Home';
import Login from './Component/Login';
import Admindashboard from './Component/Admindashboard';
import Studentregistration from './Component/Studentregistration';
import Studentdashboard from './Component/Studentdashboard';
import Companyregistration from './Component/Companyregistration';
import Uploadcv from './Component/Uploadcv';
import Companydashboard from './Component/Companydashboard';
import Uploadjob from './Component/Uploadjob';
import Applyjob from './Component/Applyjob';
import Requestapplication from './Component/Requestapplication';
import Senttestlink from './Component/Senttestlink';
import Jobnotification from './Component/Jobnotification';
import Updatesjob from './Component/Updatesjob';
import Viewcompanies from './Component/Viewcompanies';
import Viewstudents from './Component/Viewstudents';
import Viewjobs from './Component/Viewjobs';
import Placestudents from './Component/Placestudents';
import { ToastContainer, toast } from 'react-toastify';
import UpdatePassword from './Component/UpdatePassword';
import Companyprofile from './Component/Companyprofile';
import Studentprofile from './Component/Studentprofile';
import Updatecompanypassword from './Component/Updatecompanypassword';
import Updatestudentpassword from './Component/Updatestudentpassword';

function App() {
  return (
    <div>
      <BrowserRouter>
        <ToastContainer position='top-center' />
        <Routes>
          <Route path="" element={<Home />}></Route>
          <Route path="/login" element={<Login />}></Route>
          <Route path='/Admindashboard' element={<Admindashboard />}>
            <Route path="viewcompany" element={<Viewcompanies />} />
            <Route path="viewstudent" element={<Viewstudents />} />
            <Route path="viewjob" element={<Viewjobs />} />
            <Route path="placed" element={<Placestudents />} />
            <Route path="updatepassword" element={<UpdatePassword />} />
          </Route>
          <Route path='/Studentregistration' element={<Studentregistration />}></Route>

          <Route path='/studentdashboard' element={<Studentdashboard />}>
            <Route path="uploadcv/:id" element={<Uploadcv />} />
            <Route path="applyjob" element={<Applyjob />} />
            <Route path="notification" element={<Jobnotification />} />
            <Route path="studentprofile" element={<Studentprofile />} />
            <Route path="Updatestudentpassword" element={<Updatestudentpassword/>} />
          </Route>

          <Route path='/companyregistration' element={<Companyregistration />} />
          <Route path='/companydash' element={<Companydashboard />}>
            <Route path='uploadjob' element={<Uploadjob />} />
            <Route path='requestapp' element={<Requestapplication />} />
            <Route path='testlink/:aid' element={<Senttestlink />} />
            <Route path='updatejob' element={<Updatesjob />} />
            <Route path='companyprofile' element={<Companyprofile />} />
            <Route path='Updatecompanypassword' element={<Updatecompanypassword />} />

          </Route>

        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
