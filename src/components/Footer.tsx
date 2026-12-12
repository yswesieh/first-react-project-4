import {use, useEffect, useState} from "react";

const Footer = () => {
    const [filter, setFilter] = useState(0);

    useEffect(() => {
        // fetch data
        console.log("Component Did Mount");


        return () => {
            // cleanup
            console.log("Component Will UnMount");
        }
    }, []);



    useEffect(() => {
        console.log("Component Did Update");
    });

    useEffect(() => {
        console.log("count updated");
        console.log("Component Did Update by filter");
    }, [filter]);


    return (
      <div>
      </div>
  )
}
export default Footer;