import React from 'react'
import { Sidenav } from '../Styles'
import Logo from '../../assets/Exclude.png'
import { MdDashboard } from "react-icons/md";
import { HiOutlineCalendar } from "react-icons/hi2";
import { GoTasklist } from "react-icons/go";
import { PiChartLineUpLight } from "react-icons/pi";
import { HiOutlineDocumentText } from "react-icons/hi2";
import { PiSlackLogoThin } from "react-icons/pi";
import { BiLogoDiscordAlt } from "react-icons/bi";
import { IoIosAddCircleOutline } from "react-icons/io";
import { VscGoToSearch } from "react-icons/vsc";
import { MdOutlineSpeakerPhone } from "react-icons/md";
import { CiSettings } from "react-icons/ci";

const Sidebar = () => {
  return (
    <Sidenav>
        <div className="sidebar-content">
            <span className='logo-container'>
            <img src={Logo} alt="logo" className='logo' />
            <h2 className='logo-text'>Growth</h2>
            </span>

            <div className="menu">
                <span className='menu-first-item'><MdDashboard  /> <p className='dashboard_text'>Dashboard</p></span>
                <span className='menu-rest-item'><HiOutlineCalendar /> <p className='dashboard_text'>Calendar</p></span>
                <span className='menu-rest-item'><GoTasklist /> <p className='dashboard_text'>My task</p></span>
                <span className='menu-rest-item'><PiChartLineUpLight /> <p className='dashboard_text'>Statistics</p></span>
                <span className='menu-rest-item' style={{ marginLeft: '6px' }}><HiOutlineDocumentText /> <p className='dashboard_text'>Documents</p></span>
            </div>


            <div className="menu">
                  <span className='menu-one-item'><p className='dashboard_text'>INTEGRATION</p></span>
                <span className='menu-rest-two-item'><PiSlackLogoThin /> <p className='dashboard_text'>Slack</p></span>
                <span className='menu-rest-two-item'><BiLogoDiscordAlt /> <p className='dashboard_text'>Discord</p></span>
                <span className='menu-rest-two-item'><IoIosAddCircleOutline /> <p className='dashboard_text'>Add new plugin</p></span>

            </div>

             <div className="menu">
                  <span className='menu-one-item'><p className='dashboard_text'>TEAMS</p></span>
                <span className='menu-rest-two-item'><VscGoToSearch /> <p className='dashboard_text'>Seo</p></span>
                <span className='menu-rest-two-item'><MdOutlineSpeakerPhone /> <p className='dashboard_text'>Marketing</p></span>
                </div>

                <div className="menu">
                  <span className='menu-first-item'style={{backgroundColor:'white', color:'#131313'}}><CiSettings /> <p className='dashboard_text'>SETTING</p></span>
                  </div>
        </div>
    </Sidenav>
  )
}

export default Sidebar