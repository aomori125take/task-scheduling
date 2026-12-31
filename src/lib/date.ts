//日本の今日の日付をDate型で返す
export const getToday = () => {
    return new Date(
        `${new Date().toLocaleDateString("sv-SE", {
            timeZone: "Asia/Tokyo",
        })}T00:00:00Z`
    );
}

// 曜日取得（0:日曜日〜6:土曜日）
export const getDayOfWeek = (day: number) => {
    return ["日", "月", "火", "水", "木", "金", "土"][day]
}

//分を(時間):(分)に変換 
export const formatMinute = (minutes: number) => {
    const h = Math.floor(minutes / 60)
    const m = minutes % 60

    return `${h}:${String(m).padStart(2, "0")}`
}

//分を～時間～分に変換
export const formatDuration = (minutes: number) => {
    const h = Math.floor(minutes / 60)
    const m = minutes % 60

    return  h ? 
                m ? `${h}時間${m}分` : `${h}時間` 
            : `${m}分`
}