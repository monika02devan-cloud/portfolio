function Navbar(){
    return(
        <div className="nav" style={{display:"flex", justifyContent:"space-around", backgroundColor:"bisque",color:"black", padding:"10px"}}>
    <a href="body.jsx" style={{textDecoration:"none"}}>HOME</a>
    <a href="about.jsx" style={{textDecoration:"none"}}>ABOUT</a>
    <a href="skills.jsx" style={{textDecoration:"none"}}>SKILLS</a>
    <a href="project.jsx" style={{textDecoration:"none"}}>PROJECTS</a>
    <a href="contact.jsx" style={{textDecoration:"none"}}>CONTACT</a>
</div>
    )
}
export default Navbar;