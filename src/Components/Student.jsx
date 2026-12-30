function Student(props){
    return(
        <div>
            <h2> {props.name}</h2>
            <p> course : {props.course}</p>
        </div>

    );
}
export default Student