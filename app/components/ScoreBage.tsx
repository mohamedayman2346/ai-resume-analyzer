
export default function ScoreBage( {score} : {score : number}) {

    let badgeColor = '';
    let badgeText = '';

    if (score > 70) {
        badgeColor = 'bg-badge-green text-green-600';
        badgeText = "Strong";
    } else if( score > 49){
        badgeColor = 'bg-badge-yello text-yello-600';
        badgeText = 'Good Start';
    } else {
        badgeColor = 'bg-badge-red text-red-600';
        badgeText = "Need's Work";
    }

    return (
        <div className= {`px-3 py-1 rounded-full ${badgeColor}`} >
            <p className="text-sm font-medium">{badgeText}</p>
        </div>
    )
}