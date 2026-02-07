import styled from "styled-components";

export const Wrapper = styled.div`
    
     background: rgba(120, 120, 120, 0.25);
     backdrop-filter: blur(115px);
 -webkit-backdrop-filter: blur(115px);
    display:grid;
    grid-template-columns:200px 1fr;
    height:100vh;
    padding:20px;
    max-width:1100px;
    margin:auto;
    border-radius:10px;

    *{
        box-sizing:border-box;
        margin:0;
        padding:0;
    }
`

export const Sidenav = styled.div`
    background-color:white;
    display:flex;
    align-items:center;
    justify-content:center;
     border-radius:10px;
     
    



    .sidebar-content{
    width:80%;
    height:95%;
   
    }

    .logo-container{
    display:flex;
    gap:10px;
    justify-content:space-between;
    width:73%;
    margin:auto;
    align-items:center;
    }

    .logo{
    width:27px;
    height:20px;
    }

    .logo-text{
    font-size:22px;
    font-weight:bold;
     font-family: "Spline Sans", sans-serif;
    }

    .menu{
    margin-top:40px;
    width:85%;
    margin-left:7.5%;
    }
    

    .menu-first-item{
    display:flex;
    align-items:center;
    justify-content:center;
    gap:8px;
    width:100%;
    background-color:#131313;
    color:white;
    border-radius:5px;
    padding:5px 0;


    }

    .dashboard_text{
    font-size:13px;
    font-weight:medium;
    }

    .menu-rest-item{
    display:flex;
    align-items:center;
    justify-content:center;
    gap:8px;
    width:93%;
    color:#131313;
    border-radius:5px;
    padding:5px 0;
    }

    .menu-one-item{
    display:flex;
    align-items:center;
    width:100%;
    color:#131313;
    border-radius:5px;
    padding:5px 0;
    gap:8px;

    }

    .menu-rest-two-item{
    display:flex;
    align-items:center;
    width:83%;
    color:#131313;
    border-radius:5px;
    padding:5px 0;
    margin-left:15%;
    gap:8px;
    }
    


`;

export const Main_page = styled.div`
   

  .nav_div{
   display:flex;
   justify-content:space-between;
   
   width:95%;
   margin:10px auto;
  }
   

.right_nav{
 display:flex;
 align-item:center;
 width:30%;
 justify-content:space-between;
}


    .nav-icons{
    height:30px;
    width:30px;
    border-radius:100px;
    background-color: white;
    display:flex;
    align-items:center;
    justify-content:center;
    
    }

    .btn{
    width:110px;
    border-radius:15px;
    border:none;
    background-color:#000000;
    color:white;
    font-size:14px;
    }

    .btn:hover{
     background-color:grey;
     color: black;
     cursor: pointer;
     width:100px;
    }



    .man_image{
    width:28px
    }
    
   .plus{
    margin-right:6px;
    }

    .first_section{
    width:96%;
    
    margin:20px auto;
    height:39%;
    display:flex;
    justify-content:space-between;
    }

    .first_child{
    
    height:100%;
    width:35%;
    border-radius:15px;
    background-color:black;
    }
    .second_child{
    border:1px solid white;
    height:100%;
    width:35%;
    border-radius:15px;
    }

    .third_child{
    
    height:100%;
    width:25%;
    border-radius:15px;
    }

    .welcome{
    
        width:92%;
        height:92%;
        margin:8px auto;

    }

    .info{
     font-weight:400;
        font-size:15px;
        color: white;
        font-family: "Spline Sans", sans-serif;
    }

    .info_span{
    display:flex;
    justify-content:space-between;
    align-items:center;
    }

    .white_icons{
    color: white;

    }

    .icond{
    display:flex;
    gap:7px;
    }

    .number{
    color: white;
    display:flex;
    justify-content:space-between;
    margin-top: 20px;
    }

    .task{
    display:flex;
    align-items:center;
    gap : 8px
    }

    .text{
     font-size : 13px;
     color: #ffffffBF;
     font-family: "Spline Sans", sans-serif;
    }

    .text_num{
     font-family: "Spline Sans", sans-serif;
     font-size: 40px;
     font-weight: 300;
    }

    .height{
     border: 1px solid #ffffffBF;
     height : 16px;
     margin-top: 16px;
    }

    .box {
    margin-top: 18px;
  width: 64%;
  height: 6px;
  border-radius: 10px;
  background: linear-gradient(
    to right,
    white 67%,
    #ffffffBF 33%
  );
}


.container{
 display: flex;
 justify-content: space-between;    
 margin-top: 17px;

}

.card_div{
 width: 31%;
 background-color: #ffffffBF;
 height: 100px;
 border-radius: 10px;
}

.card_div_two{
 width: 31%;
 background-color: white;
 height: 100px;
 border-radius: 10px;
}

.fare{
 margin: 10px auto;
 color: black;
 width:27%;
 
}

.text_numm{
  font-size: 20px;
   font-family: "Spline Sans", sans-serif;
}






.top {
  display: flex;
  justify-content: space-between;
}

h3 {
  font-size: 18px;
  margin: 0;
  line-height: 1.1;
  font-weight:400;
   font-family: "Spline Sans", sans-serif;
}

.legend {
  display: flex;
  gap: 30px;
  font-size: 15px;
  align-items: center;
  margin-top: 16px;
}

.legend span {
  display: flex;
  align-items: center;
  gap: 6px;
}

.dot {
  accent-color: black;
}

.chart {
  width: 300px;
  height: 110px;
  margin-top: 29px;
  position:relative;
  left:-20px;

}

.area {
  fill: rgba(0,0,0,0.08);
}

.line {
  fill: none;
  stroke-width: 2;
}

.work-line {
  stroke: #111;
}

.meditation-line {
  stroke: #999;
}


.two_text{
 font-weight: bold;
 font-size: 13px;
}


.completed{
 
  font-size: 14px;
  font-weight: medium;
  color:#000000bf;

}

.double{
width: 100%;
display:flex;
gap: 6px;
 margin-top: 13px;
 align-items: center;
 padding-bottom : 12px;
}

.overview{
   font-size:14px;
    font-family: "Spline Sans", sans-serif;
    font-weight:medium;
    padding-bottom : 12px;
}


.check{
 display: flex;
 gap: 5px;
 align-items: center;
 padding-bottom:10px;
}

.dot_i{
  height:8px;
  width:8px;
  border-radius: 100px;
  background-color: black;

}
  .third{
      font-size:13px;
    font-family: "Spline Sans", sans-serif;
    font-weight:medium;
    color:#000000bf;
  }


  .sec_kid{
     width:50%;
    
  }


  .parent{ 
  display: flex;
   justify-content: space-between;
  
  }

  .img_circle{
    width:100%;
  }

  .icon_btn{
    width:100%;
    display: flex;
    gap:10px;
    margin-top: 20px;

  }

  .black_shi{
     width:34px;
     height:34px;
     border-radius:50%;
     background-color: black;
     color: white;
     border:none;
     display: flex;
     align-items: center;
     justify-content: center;

  }

  .btn_download{
  padding : 8px;
  border:1px solid black;
  width: 145px;
  border-radius:37px;
  font-size: 12px;

  }
  .btn_download:hover{
  background-color: grey;
  width:130px;
    
  }



  .second_main_shi{
    display: flex;
    justify-content: space-between;
    width:96%;
    margin:auto;
    height:158px;
   
  }


  .one_d{
     
      width: 28%;
      background-color:white;
      border-radius:15px;

  }

  .nelcome{
    width:91%;
        height:91%;
        margin:10px auto;
        
  }

  .oneoffour{
      color:black;
       font-size:11px;
        width:24px;
        height:24px;
        border-radius:50%;
        display: flex;
        align-items:center;
        justify-content: center;
    font-family: "Spline Sans", sans-serif;
    font-weight:medium;

    border: 2px solid; 
    // linear-gradient(
    // to right,
    // black 25%,
    // grey 75%);

  }

  .edit{
   font-size:20px;
  }

  .tired{
    font-size: 14px;
    font-family: "Spline Sans", sans-serif;
     font-weight:medium;
     display: flex;
        align-items:center;
        gap:10px;
      

  }
    .ired{
     display: flex;
        align-items:center;
       gap:10px;
     font-size: 12px;
    font-family: "Spline Sans", sans-serif;
     font-weight:medium;
     color:#000000bf;

    }
  
   .small_card{
     width:14%;
     height:100px;
     border-radius:15px;
     margin-top : 53px;
     background-color:white;

   }

   .meethr{
     color: black;
     font-size: 11px;
    font-family: "Spline Sans", sans-serif;
     font-weight:medium;
     padding-top: 6px;

   }

   .small_stu{
    display: flex;
        align-items:center;
        justify-content: space-between;
   }

   .sm{
        color: black;
     font-size: 8px;
      padding-top: 27px;
    font-family: "Spline Sans", sans-serif;
     font-weight:medium;
   }

   .ic{
    height:24px;
    width:24px;
    border-radius:10px 3px;
    background-color:black;
    color :white;
    display: flex;
        align-items:center;
        justify-content: center;
        position:relative;
        right:-6px;
        bottom:-10px;

   }

   .y{
     height: 50px;
     width: 50px;
     background-color: black;
     border-radius : 10px;

     position :relative;
     top:-140px;
     right:-480px;
}
     .s{
       
     font-size: 8px;
      padding-top: 5px;
    font-family: "Spline Sans", sans-serif;
     font-weight:medium;
     }
  

     .dotted{
       width:38%;
       
      height:130px;
      margin-top: 24px;
     }
  

     .fl{
     width:35%;
     margin-left:212px;

      display: flex;
      justify-content: space-between;
     }

     .fl{
        font-size: 14px;
     color : grey;
    font-family: "Spline Sans", sans-serif;
     font-weight:medium;
     }

    .dashed{
      font-size: 16px;
     color : grey;
    font-family: "Spline Sans", sans-serif;
     font-weight:medium;

     border: 2px dashed grey;
     width: 100%;
     height: 87%;
      display: flex;
      align-items:center;
        justify-content: center;
        border-radius:10px;
    }

    .last_shi{
     margin-top:-36px;
     width:96%;
     margin-left: 2%;
    }

    .okan{
     width :100%;
      
      display : flex;
      justify-content: space-between;
      margin-top: 6px;
      height:100px;

    }

    .chai{
     width:31%;
     height:100px;
     border: 2px solid;
     border-radius:10px;
     background-color:black;
    }

    .oneoffou{
      color:black;
       font-size:10px;
        width:30px;
        height:30px;
        border-radius:50%;
        display: flex;
        align-items:center;
        justify-content: center;
    font-family: "Spline Sans", sans-serif;
    font-weight:medium;

    border: 2px solid white; 
    color: white;
    }
  
`;

