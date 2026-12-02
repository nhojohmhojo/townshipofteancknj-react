import "./rules_and_regulations.css"

function RulesAndRegulations() {

  return (
    <main className="rules-and-regulations-container">
                <h1>Rules & Regulations</h1>
                <div className="rules-and-regulations">
                    <p>Recycling materials must be placed curbside no earlier than 6:00 p.m. on the evening before your
                        scheduled collection day and no later than 7:00 a.m. on the day of collection.</p>
                    <h3 className="recycling-containers">RECYCLING CONTAINER(S)</h3>
                    <p>The following restrictions and criteria apply to recycling containers used by residents for garden debris
                        and commingled recyclable material pick-up:</p>
                    <ol className="recycling-containers-list">
                        <li>Containers must be no larger than 32 gallons in size.</li>
                        <li>Containers must not have wide bottoms with narrow tops (i.e.pickle barrels).</li>
                        <li>Containers must have handles.</li>
                        <li>Containers must be made of either plastic or light weight metal not cardboard.</li>
                        <li>Filled containers must not exceed 50 lbs.</li>
                        <li><strong>NEWSPAPERS/MIXED PAPER</strong> for curbside collection must be tied into bundles, not more
                            than 12" high and
                            secured with string, twine or cord. Corrugated cardboard must be flattened and tied for curbside
                            collection.</li>
                        <li>Corrugated cardboard must be flattened and tied for curbside collection.</li>
                    </ol>
                    <h3 className="please-use-blue-issued-cans">PLEASE USE BLUE TOWNSHIP-ISSUED CANS</h3>
                    <h3 className="paper">Paper:</h3>
                    <ul className="paper-list">
                        <li>Newspaper</li>
                        <li>Magazines</li>
                        <li>Catalogs</li>
                        <li>Junk Mail</li>
                        <li>Paper Bags</li>
                        <li>Cardboard</li>
                        <li>Paperback and Telephone Books</li>
                        <li>Egg Cartons (cardboard only)</li>
                        <li>Anything else made of paper</li>
                    </ul>
                    <h3 className="please-use-yellow-issued-cans">PLEASE USE YELLOW TOWNSHIP-ISSUED CANS</h3>
                    <h3 className="no-plastic-bags">NO PLASTIC BAGS PERMITTED</h3>
                    <ul className="commingled_recyclables-heading">
                        <li className="commingled_recyclables">Commingled Recyclables:</li>
                        <li> *Please rinse/clean all residue from container(s)*</li>
                    </ul>
                    <ul className="commingled_recyclables-list">
                        <p>Aluminum food and beverage containers:</p>
                        <li>Aluminum soda, beer cans, and pet food cans, etc.</li>
                        <p>Glass food and beverage containers:</p>
                        <li>Flint (clear) Amber (brown) Green</li>
                        <p>Ferrous cans:</p>
                        <li>Tin/Steel (soup, food, coffee cans, ets.)</li>
                        <p>Plastic containers with #1, 2, 5 may include:</p>
                        <li>Soda and beverage bottles of various colors, milk and water jugs, detergent bottles, shampoo
                            bottles, bleach bottles, ketchup bottles, syrup bottles, and yogart containers, etc.</li>
                    </ul>
                    <section>
                        <p><span>Batteries:</span> The Recycling Depot only accepts vehicle batteries. This material is not
                            picked up
                            curbside.
                            For all other types of battery disposal, please refer to BCUA website.</p>
                        <p><span>White Goods:</span> washers, dryers, refrigerators, freezers, water heaters, air conditioners,
                            etc. are
                            accepted at the Recycling Depot.</p>
                        <p><span>Electronics:</span> computers, monitors, wires, cables, keyboards, computer mice, telephones,
                            computer
                            components, & household electronics (TV’s, VCR’s, DVD players, stereos, & microwaves) are accepted
                            at
                            the Recycling Depot.</p>
                        <p className="items-tvs-radios-wooden-cabinets">Items such as TV’s or radios in large wooden cabinets are
                            not accepted.</p>
                        <p><span>Used Motor Oil:</span> Residents are permitted to bring used motor oil to the recycling depot
                            during normal
                            hours of operation. The used oil cannot be mixed with any other type of fluids such as antifreeze.
                        </p>
                    </section>
                </div>
        </main>
  )
}

export default RulesAndRegulations;
