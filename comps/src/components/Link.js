import classNames from "classnames";
import useNavigation from "../hooks/use-navigation";


// link elt to manually navigate us through our app to prevent total JS refresh from browser
function Link({ to, className, children, activeClassName }) {
    const {navigate, currPath } = useNavigation();

    const handleClick = (event) => {
        if(event.metaKey || event.ctrlKey) return; // if user pressing cmmd or ctrl to open in new tab, let the browser handle this naturally

        event.preventDefault();
        navigate(to);
    };

    const classes = classNames(
        'text-blue-500',
        className,
        currPath === to && activeClassName
    );

    return (
        <a className={classes} onClick={handleClick}>
            {children}
        </a>
    );
}

export default Link;