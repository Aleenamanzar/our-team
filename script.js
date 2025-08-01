AOS.init();


    const btn = document.getElementById("topBtn");
    window.onscroll = () => {
      btn.style.display = window.scrollY > 200 ? "block" : "none";
    };
    btn.onclick = () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    };


    // modal 

    function p1(){
        alert("Ayesha Khan – Web Developer InternAyesha loves transforming creative ideas into fully functional, interactive websites. She enjoys solving coding puzzles and ensuring every project is responsive and user-friendly.")
    }

    function p2(){
        alert("Hamza Ali – Graphic Designer InternHamza has a passion for crafting visually stunning designs that capture attention. He enjoys experimenting with colors and typography to create unique branding experiences.")
    }

    function p3(){
        alert("Sara Ahmed – Content Writer InternSara loves weaving words into engaging stories and blogs. With a cup of coffee by her side, she can craft compelling content that connects with audiences.")
    }

    function p4(){
        alert("Bilal Hussain – Mobile App Developer InternBilal is enthusiastic about building smooth and responsive mobile applications. He enjoys turning complex ideas into simple, user-friendly solutions.")
    }

    function p5(){
        alert("Fatima Noor – Social Media Marketing InternFatima enjoys creating impactful social media campaigns that drive engagement. She has a knack for spotting trends and making content go viral.")
    }

    function p6(){
        alert("Umar Farooq – UI/UX Designer InternUmar loves designing seamless user experiences with clean and minimal layouts. He is passionate about making digital products intuitive and aesthetically pleasing.")
    }

    function p7(){
        alert("Hina Rehman – Data Analyst InternHina enjoys diving into large datasets to uncover meaningful patterns and insights. She loves using data to solve real-world business problems.")
    }

    function p8(){
        alert("Ahmed Raza – Cybersecurity InternAhmed is passionate about securing systems against cyber threats. He enjoys problem-solving and ensuring that sensitive data stays protected.")
    }

   