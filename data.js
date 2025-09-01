const portfolioData = {
  welcome: {
    greeting: "Hello, I'am Adin",
    roles: ["Prompt Engineer", "Frontend Developer", "Backend Developer", "API Developer", "AdinSoft Developer"]
  },
  about: {
    photo: "https://files.catbox.moe/9wzh94.jpg",
    description: "I am a passionate and dedicated developer with a strong foundation in web technologies. My journey in programming started with a curiosity for how things work on the internet, which quickly evolved into a full-fledged passion for building elegant and functional web applications. I thrive in challenging environments and am always eager to learn and adapt to new technologies. My goal is to create seamless user experiences by writing clean, efficient, and maintainable code.",
    details: [
      { svg: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-user"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>', text: "15 Years Old" },
      { svg: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-map-pin"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>', text: "Central Java, Indonesia 🇮🇩" },
      { svg: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-briefcase"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>', text: "SMA Negeri 01 TENJOLAYA" },
      { svg: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-user"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>', text: "Male" }
    ]
  },
  skills: {
    frontend: [
      { name: "Next.js", level: "75%" },
      { name: "React.js", level: "80%" },
      { name: "JavaScript (ES6+)", level: "85%" },
      { name: "HTML5", level: "95%" },
      { name: "CSS3 & SASS", level: "90%" }
    ],
    backend: [
      { name: "Node.js", level: "70%" },
      { name: "CodeIgniter", level: "40%" },
      { name: "PHP", level: "60%" },
      { name: "Express.js", level: "65%" },
      { name: "MongoDB", level: "55%" }
    ]
  },
  istri: [
    {
      name: "Erine",
      image: "https://files.catbox.moe/9wzh94.jpg",
      series: "JKT 48",
      description: "Erine is a young trainee in JKT48’s 12th Generation who is rapidly growing. With her talent in dancing and music, a cheerful yet unique personality, along with her diverse background and identity as a Chinese-Indonesian Muslim, Erine easily captures attention. Her catchphrase is also quite memorable. If you’d like, I can help find her stage performance videos or social media content—just let me know!."
    },
    {
      name: "Oline",
      image: "https://raw.githubusercontent.com/NdikzDatabase/Database/main/Database/1756688226527-c8qf0n.jpg",
      series: "JKT 48",
      description: "Oline Manuel (also known as Oline Manuel Thjay) is a 12th Generation JKT48 trainee, born on November 3, 2007, in Jakarta. She is known for her talent in ballet, visual arts, and her calm yet warm persona. Her debut setlists include Aitakatta and Pajama Drive. The charm of her gentle eyes and simplicity makes Oline easily loved by wota. Her energetic catchphrase has also become a distinctive trait that carries positive energy and leaves a strong impression."
    },
    {
      name: "Setsuna",
      image: "https://raw.githubusercontent.com/NdikzDatabase/Database/main/Database/1756688621414-m8lhem.jpg",
      series: "JKT 48",
      description: "Michelle Alexandra “Michie” Suandi, born April 22, 2009, in Jakarta (raised in Palembang), is a 11th Generation trainee of JKT48 who steadily rose to fame. Her captivating visuals and stage presence earned her early attention—and she became the first trainee to reach over a million followers on TikTok and Instagram. She has earned center roles in the “Aitakatta” and “Pajama Drive” setlists, demonstrating significant trust from management even before full promotion. As of November 2024, she officially became a full member of JKT48. Michie is known for her warm demeanor, heartfelt dedication, and rapidly growing popularity both on stage and online."
    }
  ],
  contact: {
    intro: "I'm always excited to connect with new people. Whether you have a project in mind, a question about my work, or just want to say hi, feel free to reach out. I'll get back to you as soon as I can.",
    channels: [
      { svg: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-link-2"><path d="M15 7h3a5 5 0 0 1 5 5 5 5 0 0 1-5 5h-3m-6 0H6a5 5 0 0 1-5-5 5 5 0 0 1 5-5h3"></path><line x1="8" y1="12" x2="16" y2="12"></line></svg>', text: "Profile", handle: "nefu.life/nefu", url: "https://nefu.life/nefu" },
      { svg: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-github"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>', text: "GitHub", handle: "alip-jmbd", url: "https://github.com/alip-jmbd" },
      { svg: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-message-circle"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>', text: "WhatsApp", handle: "adin", url: "https://wa.me/6285718581788" }
    ]
  }
};