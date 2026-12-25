interface SearchBoxProps {
    value: string
    onChange: (text: string) => void
}

export function SearchBox({value, onChange}: SearchBoxProps) {
    return (
        <input type="search" 
        placeholder="ค้นหาอุปกรณ์" value={value}
        onChange={(e) => onChange(e.target.value)}/>
    )
}