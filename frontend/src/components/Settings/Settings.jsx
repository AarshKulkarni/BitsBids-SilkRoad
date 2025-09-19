import './Settings.css';
import Sidebar from './layout/Sidebar/Sidebar';
import Content from './layout/Content/Content';

const Settings=()=> {
  return (
    <>
      <div className='app'>
        <Sidebar />
        <Content />
      </div>
    </>
  )
}

export default Settings
