import "./recycling_depot_inforamtion.css"

function RecyclingDepotInformation() {

  return (
    <main className="recycling-depot-container">
            <h1>Recycling Depot</h1>
            <div className="recycling-depot">
                <p>The Recycling Depot located at 1600 River Road is open from 7:00 a.m. to 2:45 p.m. Friday, Saturday, and
                    Sunday. The depot is closed Monday through Thursday. Residents may bring white goods such as stoves,
                    water heaters, air conditioners, refrigerators, electronics, washers and dryers to the Recycling Depot
                    during its normal business hours. There is a designated drop off area for the white goods. This offer is
                    not open to businesses.</p>
                <p><strong>Composting/Firewood</strong> The DPW stores wood chips at the Greenhouse located at the foot of
                    Lindbergh Boulevard, east of Glenwood Ave. Fire wood is stored at the recycling depot in the DPW yard on
                    the west side of River Road, just north of West Englewood Ave. Whenever available, firewood and wood
                    chips are free for the taking. In all cases, the rule is first come, first served.</p>
                <p>If you have further question, you can call the Department of Public Works at 201-837-1600 Ext.1727 or
                    call the recycling hotline at 201-837-1600 ext 1946.</p>
                <p className="colored-containers"><span style={{color: "yellow"}}>YELLOW</span> & <span
                    style={{color: "blue"}}>BLUE</span> RECYCING CONTAINERS, INITIAL ONE FREE TO RESIDENTS, 
                    ARE AVAILABLE AT THE RECYCLING DEPOT.</p>
            </div>
        </main>
  )
}

export default RecyclingDepotInformation;
