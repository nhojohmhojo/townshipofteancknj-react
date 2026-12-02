import "./recycling_quick_reference.css"

function RecyclingQuickReference() {

  return (
    <main className="recycling-calendar-quick-reference-container">
            <h1>Recycling Quick Reference Calendar</h1>
            <div className="recycling_calendar_quick_reference">
                <h2>Recycling pickup schedule quick reference.</h2>
                <h3 className="year">2022</h3>
                <table className="table-2022">
                    <thead>
                        <tr>
                            <th></th>
                            <th>Zone 1</th>
                            <th>Zone 2</th>
                            <th>Zone 3</th>
                            <th>Zone 4</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Jan</td>
                            <td>3, 18, 31
                                <br/>
                                Xmas tree: 3, 18
                            </td>
                            <td>4, 19
                                <br/>
                                Xmas tree: 3, 18
                            </td>
                            <td>5, 20
                                <br/>
                                Xmas tree: 4, 19
                            </td>
                            <td>6, 21
                                <br/>
                                Xmas tree: 4, 19
                            </td>
                        </tr>
                        <tr>
                            <td>Feb</td>
                            <td>14, 28
                                <br/>
                                Garden debri: 22
                            </td>
                            <td>1, 15
                                <br/>
                                Garden debri: 22
                            </td>
                            <td>2, 16
                                <br/>
                                Garden debri: 23
                            </td>
                            <td>3, 17
                                <br/>
                                Garden debri: 23
                            </td>
                        </tr>
                        <tr>
                            <td>Mar</td>
                            <td>14, 28
                                <br/>
                                Garden debri: 14, 28
                            </td>
                            <td>1, 15, 29
                                <br/>
                                Garden debri: 14, 18
                            </td>
                            <td>2, 16, 30
                                <br/>
                                Garden debri: 15, 29
                            </td>
                            <td>3, 17, 31
                                <br/>
                                Garden debri: 15, 29
                            </td>
                        </tr>
                        <tr>
                            <td>Apr</td>
                            <td>11, 25
                                <br/>
                                Garden debri: 4, 11, 18, 25
                            </td>
                            <td>12, 26
                                <br/>
                                Garden debri: 4, 11, 18, 25
                            </td>
                            <td>13, 27
                                <br/>
                                Garden debri: 5, 12, 19, 26
                            </td>
                            <td>14, 28
                                <br/>
                                Garden debri: 5, 12, 19, 26
                            </td>
                        </tr>
                        <tr>
                            <td>May</td>
                            <td>9, 23
                                <br/>
                                Garden debri: 2, 9, 16, 23, 31
                            </td>
                            <td>10, 24
                                <br/>
                                Garden debri: 2, 9, 16, 23, 31
                            </td>
                            <td>11, 25
                                <br/>
                                Garden debri: 3, 10, 17, 24
                            </td>
                            <td>12, 26
                                <br/>
                                Garden debri: 3, 10, 17, 24
                            </td>
                        </tr>
                        <tr>
                            <td>Jun</td>
                            <td>6, 20
                                <br/>
                                Garden debri: 6, 13, 20, 27
                            </td>
                            <td>7, 21
                                <br/>
                                Garden debri: 6, 13, 20, 17
                            </td>
                            <td>8, 22
                                <br/>
                                Garden debri: 1, 7, 14, 21, 28
                            </td>
                            <td>9, 23
                                <br/>
                                Garden debri: 1, 7, 14, 21, 28
                            </td>
                        </tr>
                        <tr>
                            <td>Jul</td>
                            <td>5, 18
                                <br/>
                                Garden debri: 5, 11, 18, 25
                            </td>
                            <td>6, 19
                                <br/>
                                Garden debri: 5, 11, 18, 25
                            </td>
                            <td>7, 20
                                <br/>
                                Garden debri: 6, 12, 19, 26
                            </td>
                            <td>8, 21
                                <br/>
                                Garden debri: 6, 12, 19, 26
                            </td>
                        </tr>
                        <tr>
                            <td>Aug</td>
                            <td>1, 15, 29
                                <br/>
                                Garden debri: 1, 8, 15, 29
                            </td>
                            <td>2, 16, 30
                                <br/>
                                Garden debri: 1, 8, 15, 29
                            </td>
                            <td>3, 17, 31
                                <br/>
                                Garden debri: 2, 9, 16, 30
                            </td>
                            <td>4, 18
                                <br/>
                                Garden debri: 2, 9, 16, 30
                            </td>
                        </tr>
                        <tr>
                            <td>Sep</td>
                            <td>12, 26
                                <br/>
                                Garden debri: 6, 12, 19, 26
                            </td>
                            <td>13, 27
                                <br/>
                                Garden debri: 6, 12, 19, 26
                            </td>
                            <td>14, 28
                                <br/>
                                Garden debri: 7, 13, 20, 27
                            </td>
                            <td>1, 15, 29
                                <br/>
                                Garden debri: 7, 13, 20, 27
                            </td>
                        </tr>
                        <tr>
                            <td>Oct</td>
                            <td>11, 24
                                <br/>
                                Garden debri: 3
                            </td>
                            <td>12, 25
                                <br/>
                                Garden debri: 3
                            </td>
                            <td>13, 26
                                <br/>
                                Garden debri: 4
                            </td>
                            <td>14, 27
                                <br/>
                                Garden debri: 4
                            </td>
                        </tr>
                        <tr>
                            <td>Nov</td>
                            <td>7, 21</td>
                            <td>8, 22</td>
                            <td>9, 23</td>
                            <td>10, 25</td>
                        </tr>
                        <tr>
                            <td>Dec</td>
                            <td>5, 19</td>
                            <td>6, 20</td>
                            <td>7, 21</td>
                            <td>8, 22</td>
                        </tr>
                        <tr></tr>
                        <tr></tr>
                        <tr>
                            <th></th>
                            <th>Zone 5</th>
                            <th>Zone 6</th>
                            <th>Zone 7</th>
                            <th>Zone 8</th>
                        </tr>
                        <tr>
                            <td>Jan</td>
                            <td>10, 24
                                <br/>
                                Xmas tree: 5, 20
                            </td>
                            <td>11, 25
                                <br/>
                                Xmas tree: 5, 20
                            </td>
                            <td>12, 26
                                <br/>
                                Xmas tree: 6, 21
                            </td>
                            <td>13, 27
                                <br/>
                                Xmas tree: 6, 21
                            </td>
                        </tr>
                        <tr>
                            <td>Feb</td>
                            <td>7, 22
                                <br/>
                                Garden debri: 24
                            </td>
                            <td>8, 23
                                <br/>
                                Garden debri: 24
                            </td>
                            <td>9, 24
                                <br/>
                                Garden debri: 25
                            </td>
                            <td>10, 25
                                <br/>
                                Garden debri: 25
                            </td>
                        </tr>
                        <tr>
                            <td>Mar</td>
                            <td>7, 21
                                <br/>
                                Garden debri: 16, 30
                            </td>
                            <td>8, 22
                                <br/>
                                Garden debri: 16, 30
                            </td>
                            <td>9, 23
                                <br/>
                                Garden debri: 17, 31
                            </td>
                            <td>10, 24
                                <br/>
                                Garden debri: 17, 31
                            </td>
                        </tr>
                        <tr>
                            <td>Apr</td>
                            <td>4, 18
                                <br/>
                                Garden debri: 6, 13, 20, 27
                            </td>
                            <td>5, 19
                                <br/>
                                Garden debri: 6, 13, 20, 27
                            </td>
                            <td>6, 20
                                <br/>
                                Garden debri: 7, 14, 21, 28
                            </td>
                            <td>7, 21
                                <br/>
                                Garden debri: 7, 14, 21, 28
                            </td>
                        </tr>
                        <tr>
                            <td>May</td>
                            <td>2, 16, 31
                                <br/>
                                Garden debri: 4, 11, 18, 25
                            </td>
                            <td>3, 17
                                <br/>
                                Garden debri: 4, 11, 18, 25
                            </td>
                            <td>4, 18
                                <br/>
                                Garden debri: 5, 12, 19, 26
                            </td>
                            <td>5, 19
                                <br/>
                                Garden debri: 5, 12, 19, 26
                            </td>
                        </tr>
                        <tr>
                            <td>Jun</td>
                            <td>13, 27
                                <br/>
                                Garden debri: 2, 8, 15, 22, 29
                            </td>
                            <td>1, 14, 28
                                <br/>
                                Garden debri: 2, 8, 15, 22, 29
                            </td>
                            <td>2, 15, 29
                                <br/>
                                Garden debri: 3, 9, 16, 23, 30
                            </td>
                            <td>3, 16, 30
                                <br/>
                                Garden debri: 3, 9, 16, 23, 30
                            </td>
                        </tr>
                        <tr>
                            <td>Jul</td>
                            <td>11, 25
                                <br/>
                                Garden debri: 7, 13, 20, 27
                            </td>
                            <td>12, 26
                                <br/>
                                Garden debri: 7, 13, 20, 27
                            </td>
                            <td>13, 27
                                <br/>
                                Garden debri: 8, 14, 21, 28
                            </td>
                            <td>14, 28
                                <br/>
                                Garden debri: 8, 14, 21, 28
                            </td>
                        </tr>
                        <tr>
                            <td>Aug</td>
                            <td>8, 22
                                <br/>
                                Garden debri: 3, 10, 17, 24, 31
                            </td>
                            <td>9, 23
                                <br/>
                                Garden debri: 3, 10, 17, 24, 31
                            </td>
                            <td>10, 24
                                <br/>
                                Garden debri: 4, 11, 18, 25
                            </td>
                            <td>11, 25
                                <br/>
                                Garden debri: 4, 11, 18, 25
                            </td>
                        </tr>
                        <tr>
                            <td>Sep</td>
                            <td>6, 19
                                <br/>
                                Garden debri: 8, 14, 21, 28
                            </td>
                            <td>7, 20
                                <br/>
                                Garden debri: 8, 14, 21, 28
                            </td>
                            <td>8, 2
                                <br/>
                                Garden debri: 1, 9, 15, 22, 29
                            </td>
                            <td>9, 22
                                <br/>
                                Garden debri: 1, 9, 15, 22, 29
                            </td>
                        </tr>
                        <tr>
                            <td>Oct</td>
                            <td>3, 17, 31
                                <br/>
                                Garden debri: 5
                            </td>
                            <td>4, 18
                                <br/>
                                Garden debri: 5
                            </td>
                            <td>5, 19
                                <br/>
                                Garden debri: 6
                            </td>
                            <td>6, 20
                                <br/>
                                Garden debri: 6
                            </td>
                        </tr>
                        <tr>
                            <td>Nov</td>
                            <td>14, 28</td>
                            <td>1, 15, 29</td>
                            <td>2, 16, 30</td>
                            <td>3, 17</td>
                        </tr>
                        <tr>
                            <td>Dec</td>
                            <td>12, 27</td>
                            <td>13, 28</td>
                            <td>14, 29</td>
                            <td>1, 15, 30</td>
                        </tr>
                    </tbody>
                </table>
                <div className="second-table">
                    <h3 className="year">2023</h3>
                    <table className="table-2023">
                        <thead>
                            <tr></tr>
                            <tr>
                                <th></th>
                                <th>Zone 1</th>
                                <th>Zone 2</th>
                                <th>Zone 3</th>
                                <th>Zone 4</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Jan</td>
                                <td>3, 17, 30
                                    <br/>
                                    Xmas tree: 9, 23
                                </td>
                                <td>4, 18, 31
                                    <br/>
                                    Xmas tree: 9, 23
                                </td>
                                <td>5, 19
                                    <br/>
                                    Xmas tree: 10, 24
                                </td>
                                <td>6, 20
                                    <br/>
                                    Xmas tree: 10, 24
                                </td>
                            </tr>
                            <tr>
                                <th></th>
                                <th>Zone 5</th>
                                <th>Zone 6</th>
                                <th>Zone 7</th>
                                <th>Zone 8</th>
                            </tr>
                            <tr>
                                <td></td>
                                <td>9, 23
                                    <br/>
                                    Xmas tree: 11, 25
                                </td>
                                <td>10, 24
                                    <br/>
                                    Xmas tree: 11, 25
                                </td>
                                <td>11, 25
                                    <br/>
                                    Xmas tree: 12, 26
                                </td>
                                <td>12, 26
                                    <br/>
                                    Xmas tree: 12, 26
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>    
            </div>
        </main>
  )
}

export default RecyclingQuickReference;
