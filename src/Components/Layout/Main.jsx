
import React from 'react'
import { Main_page } from '../Styles'
import { CiSearch } from "react-icons/ci";
import { IoIosNotificationsOutline } from "react-icons/io";
import Man from '../../assets/man.png'
import circle from '../../assets/circle.png'
import { MdShare } from "react-icons/md";
import { BiDotsVerticalRounded } from "react-icons/bi";
import { FaRegDotCircle } from "react-icons/fa";
import { MdOutlineDownloading } from "react-icons/md";
import { IoCheckmarkDoneCircleSharp } from "react-icons/io5";
// import ChartImage from '../../assets/group.png'
import { AiOutlinePieChart } from "react-icons/ai";
import VisibilityOnChange from "./Bichart";
import { RiLineChartLine } from "react-icons/ri";
import { RiEdit2Line } from "react-icons/ri";
import { MdPeopleOutline } from "react-icons/md";
import { BsThreeDots } from "react-icons/bs";
import { CiBellOn } from "react-icons/ci";

import { IoIosContact } from "react-icons/io";

import { MdOutlineNoteAdd } from "react-icons/md";
import { MdOutlineEdit } from "react-icons/md";
import { MdDelete } from "react-icons/md";
import { PiGreaterThanLight } from "react-icons/pi";



const Main = () => {
  return (
    <Main_page>
        <div className='nav_div'>
            <h2>Hi, User!</h2>
            <div className='right_nav'>
                <button className='btn'><span className='plus'>+</span>   Create</button>
                <div className='nav-icons'><CiSearch /></div>
                <div className='nav-icons'><IoIosNotificationsOutline /></div>
                <span><img src={Man} alt="manpic" className='man_image'/></span>
            </div>
        </div>

        <div className="first_section">
            <div className="first_child">
                <div className="welcome">
                    <div className='info_span'>
                         <h3 className='info'>Over all information</h3>
                         <div className='icond'>
                            <MdShare className='white_icons'/>
                            <BiDotsVerticalRounded className='white_icons'/>

                         </div>

                    </div>

                    <div className='number'>
                        <span className='task'>
                            <h1 className='text_num'>43</h1>
                            <p className='text'>
                                Task done <br /> for all time
                            </p>
                        </span>
                        <div className='height'></div>
                        <span className='task'>
                            <h1 className='text_num'>2</h1>
                            <p className='text'>
                                project's <br /> are stopped
                            </p>
                        </span>
                    </div>

                     
                     <div className="box"></div>

                    <div className="container">
                       <div className="card_div">
                        <div className='fare'>
                            <FaRegDotCircle />

                        </div>
                        <div style={{marginTop:'40px', width:'100%'}}>
                            <p style={{textAlign:'center'}}>project's</p>
                        </div>
                       </div>
                       <div className="card_div_two" style={{backgroundColor:'#ffffffE6'}}>

                         <div className='fare'>
                            <MdOutlineDownloading />

                        </div>
                        <div style={{marginTop:'17px', width:'100%'}}>
                            <p style={{textAlign:'center'}}><span className='text_numm'>2</span> <br /> in progress</p>
                        </div>

                       </div>
                       <div className="card_div_two">

                        <div className='fare'>
                           <IoCheckmarkDoneCircleSharp />

                        </div>
                        <div style={{marginTop:'17px', width:'100%'}}>
                            <p style={{textAlign:'center'}}> <span className='text_numm'>25</span> <br /> Completed</p>
                        </div>

                       </div>
                    </div>

                </div>

            </div>
            <div className="second_child">
                


             <div className="welcome">
      <div className="top">
        <h3>Weekly process</h3>

        <AiOutlinePieChart />

        </div>

        <div className="legend">
          <span> <input type="radio" name="weekly-process" className='dot'/> Work</span>
          <span><input type="radio" name="weekly-process" className='dot' /> Meditation</span>
        </div>
      

    {/* <img src={ChartImage} alt="chart" className='chart' /> */}
         <VisibilityOnChange />



    </div>







            </div>
            <div className="third_child" style={{backgroundColor:'white'}}>

                <div className="welcome">
                 <div className="top">
              <h3>Month Progress</h3>

                  <RiLineChartLine />

                 </div>
            

               <div className="double">
                <span className='two_text'>30%</span>
               <p className='completed'>completed to last month</p>

               </div>

               <div className="parent">
                <div className="first_kid">
                    <h3 className='overview'>Overview</h3>
                   
                    
                    {/* <div className="flex items-center gap-2">
          <span className="w-3 h-3 bg-gray-600 rounded-full" />
          <span>Meditation</span>
        </div> */}

               <div className='check'>
                <span className='dot_i'></span>
                <span className='third'>work</span>
               </div>
               <div className='check'>
                <span style={{backgroundColor:'#000000a6'}} className='dot_i'></span>
                <span className='third'>Meditation</span>
               </div>
               <div className='check'>
                <span style={{backgroundColor:'#00000059'}} className='dot_i'></span>
                <span className='third'>Project's</span>
               </div>
              



                </div>
                <div className="sec_kid">
                    <img src={circle} alt="circle" className='img_circle'/>
                </div>
                 </div>

                   <div className='icon_btn'>
                    <button className='black_shi'><MdShare /></button>
                    <button className='btn_download'>Download Report</button>
                   </div>
                </div>


            </div>
        </div>

        {/* second side */}

        <div className="second_main_shi">
            <div className='one_d'>
                <div className="nelcome">
                   <div className='info_span' style={{paddingBottom:'10px'}}>
                         <h3 className='info' style={{color:'black'}}>Month's Goals</h3>
                         <div className='icond'>
                            {/* <MdShare className='white_icons'/> */}
                            <div className='oneoffour'>1/4</div>
                            <RiEdit2Line className='edit'/>
                              </div>
                         </div>

         <div style={{paddingBottom:'10px'}} className='tired'> <input type="radio"  className='dot'/> 1h Meditation</div>  
         <div style={{paddingBottom:'10px'}} className='ired'> <input type="radio"  className='dot'/> 10m Running</div>  
         <div style={{paddingBottom:'10px'}} className='ired'> <input type="radio"  className='dot'/> 30m Workout</div>  
          <div className='ired'><input type="radio"  className='dot' />30m pooja & reed book</div>

                </div>
            </div>
            <div className='small_card'>
               <div className="nelcome">
                   
                <div className="info_span">
                   <MdPeopleOutline />
                   <BsThreeDots />
                </div>

                <div className='meethr'>
                    Meet hr for <br /> project
                </div>

                <div className="small_stu">
                    <p className='sm'>Tonight</p>
                    <div className='ic'>

                      <CiBellOn  className='i'/>
                    </div>
                </div>
               </div>
               
            </div>
            <div className='small_card'>
  
               

                <div className="nelcome">
                   
                <div className="info_span">
                   <IoIosContact />
                   <BsThreeDots />
                </div>

                <div className='meethr'>
                    Boss <br /> Appointment
                </div>

                <div className="small_stu">
                    <p className='sm'>Next Morning</p>
                    <div className='ic' style={{backgroundColor:'white', color:'black'}}>

                      <CiBellOn  className='i'/>
                    </div>
                </div>
               </div>

            </div>
            <div className='dotted'>
              
                 <div className='fl'>
                    <p>Open archive  </p>
                <PiGreaterThanLight />
                </div>

                <div className="dashed">
                    + Add task
                </div>
               
                
            </div>
            
        </div>
          {/* small shi */}
                <div className='y'>
                    <div className="small_stu">
                        <p className='s' style={{color:'white'}}>Add note</p>
                        <MdOutlineNoteAdd style={{color:'white'}}/>
                        
                    </div>
                    <div className="small_stu">
                        <p className='s' style={{color:'white'}}>Edit</p>
                        <MdOutlineEdit  style={{color:'white'}}/>
                        
                    </div>
                    <div className="small_stu">
                        <p className='s' style={{color:'white'}}>Delete</p>
                        <MdDelete  style={{color:'white'}}/>
                        
                    </div>
                </div>

                <div className="last_shi">
                    <h3 className='info' style={{color:'black'}}>Last Project's</h3>


                    <div className="okan">
                        <div className='chai'>

                            <div className="nelcome">
                                 <div className='info_span' style={{paddingBottom:'10px'}}>
                         <h3 className='info' style={{color:'white'}}>New schedule</h3>
                         <div className='icond'>
                            {/* <MdShare className='white_icons'/> */}
                            <div className='oneoffou'>96%</div>
                            
                              </div>
                         </div>
                          <div className='check'>
                <span style={{backgroundColor:'white', marginTop:'-10px'}} className='dot_i'></span>
                <span className='third' style={{color:'grey', fontSize:'10px', marginTop:'-10px'}}>in progress</span>
               </div>


              <div style={{display:'flex', alignItems:'center', marginTop:'-10px', gap:'2px'}}>
                 <span    className='third' style={{color:'white', fontSize:'10px', }}>Done:</span><p className='third' style={{color:'grey', fontSize:'10px',marginTop:'10px' }} >create a new and unique ui design for my <br /> youtube family.</p>
              </div>
                         </div>
                            
                        </div>
                        <div className='chai'>
                             <div className="nelcome">
                                 <div className='info_span' style={{paddingBottom:'10px'}}>
                         <h3 className='info' style={{color:'white'}}>Anime ui Design</h3>
                         <div className='icond'>
                            {/* <MdShare className='white_icons'/> */}
                            <div className='oneoffou'>100%</div>
                            
                              </div>
                         </div>
                          <div className='check'>
                <span style={{backgroundColor:'white', marginTop:'10px'}} className='dot_i'></span>
                <span className='third' style={{color:'white', fontSize:'11px', marginTop:'10px'}}>completed</span>
               </div>


            
                         </div>
                        </div>
                        <div className='chai'>
                             <div className="nelcome">
                                 <div className='info_span' style={{paddingBottom:'10px'}}>
                         <h3 className='info' style={{color:'white'}}>Creative ui Design</h3>
                         <div className='icond'>
                            {/* <MdShare className='white_icons'/> */}
                            <div className='oneoffou'>100%</div>
                            
                              </div>
                         </div>
                          <div className='check'>
                <span style={{backgroundColor:'white', marginTop:'10px'}} className='dot_i'></span>
                <span className='third' style={{color:'white', fontSize:'11px', marginTop:'10px'}}>completed</span>
               </div>


            
                         </div>
                        </div>
                    </div>
                </div>


    </Main_page>
  )
}

export default Main