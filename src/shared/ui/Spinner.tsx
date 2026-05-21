interface SpinnerProps {
    message?: string
}

const Spinner = ({ message }: SpinnerProps) => {
    return (
        <div className="inline-flex flex-col items-center gap-5">
            <div className="spinner">
            </div>
            {message && (
                <span className="text-md text-text-primary tracking-wide">{message}</span>
            )}
        </div>
    )
}

export default Spinner