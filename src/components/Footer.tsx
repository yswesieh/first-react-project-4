import {useState} from "react";

const Footer = () => {
    const [value, setValue] = useState(1); //

    return (
      <div className="h-25 p-4 bg-blue-100 flex justify-between items-center">
          {value === 0 &&
              <a href="https://github.com/Joseph-M-M">Github</a>
          }
          <a href="https://www.linkedin.com/in/joseph-m-m/">LinkedIn</a>
      </div>
  )
}
export default Footer;