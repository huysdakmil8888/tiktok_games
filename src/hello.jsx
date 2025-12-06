export default function Hello({className, ...props}) {
    console.log('🚀 ~ props:', props);
    return (
    <div>
        <button {...props} className={className}>click me</button>
    </div>)
}