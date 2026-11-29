// تحميل html
document.addEventListener("DOMContentLoaded", () => {
    // Dark Mode
    const themeBtn = document.createElement("button");
    themeBtn.textcontent = "Mode sombre";
    themeBtn.classList.add("theme-toggle");
    document.body.appendChild(themeBtn);
    themeBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");
        // النص ديال زر 
        if (document.body.classList.contains("dark-mode")) {
            themeBtn.textContent = "Mode clair";
        } else {
            themeBtn.textContent = "Mode sombre";
        }
    });
    //  nan عداد الكليكات
    let clisCount = 0;
    const navLiens = document.querySelectorAll("nav a");
    navLiens.forEach(clien) =>{
        lien.addEventListener("click", () =>{
            clicsCount ++ ;
            
        })
    }