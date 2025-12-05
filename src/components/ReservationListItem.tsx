import { Link } from "react-router-dom";
import jsPDF from "jspdf";
import { Reservation } from "../interfaces/interfaces";

type ReservationItemProp = {
    reservation : Reservation
}

const generatePDF = () => {
    const doc = new jsPDF();
    const logoHotelo = new Image();
    logoHotelo.src = '../src/assets/media/hotelo.png';
    const reservation = document.getElementById('reservation');
    
    const reservationContent = reservation ? reservation.innerText : 'Reservation Not Found';
    const formatText = 'Thank you for choosing us!. We look forward to welcoming you!. For cancellations or modifications, please contact us at least 48 hours before arrival.';
    doc.addImage(logoHotelo, 'PNG', 150, 20, 40, 20);
    doc.text(`${reservationContent} ${formatText}` , 15, 30 ,{
        maxWidth : 160,
        align : 'left'
    })
    doc.output('dataurlnewwindow');
}

export const ReservationListItem = ({reservation}: ReservationItemProp) => {
    const { id, clientName, hotel, initialDate, endDate} = reservation;
    
  return (
    <div id="reservation"
        className="flex flex-col w-4/5 md:w-2/3 bg-indigo-200  rounded-md m-2  my-4 p-5">
        <div className="flex justify-between items-center pb-6">
            <span>RESERVATION INFO</span>
            <img src='../src/assets/media/hotelo.png' alt="hotelo logo"
            className="w-28" />
        </div>
        <span>
            Client : <strong>{clientName}</strong>
        </span>
        <span>
            Hotel : <strong>{hotel}</strong>
        </span>
         <span>
            Valid from : <strong>{ initialDate}</strong>
        </span>
         <span>
            to : <strong>{ endDate }</strong>
        </span>
        <br />

        <div className="flex justify-stretch mb-4">
            <Link to={`/reservations/${id}`} className='mr-6'>
                <svg xmlns="http://www.w3.org/2000/svg" width="38" height="38" viewBox="0 0 24 24" fill="none">
                <path d="M18.988 2.012l3 3L19.701 7.3l-3-3zM8 16h3l7.287-7.287l-3-3L8 13z" fill="#202020"/>
                <path d="M19 19H8.158c-.026 0-.053.01-.079.01c-.033 0-.066-.009-.1-.01H5V5h6.847l2-2H5c-1.103 0-2 .896-2 2v14c0 1.104.897 2 2 2h14a2 2 0 0 0 2-2v-8.668l-2 2V19z" fill="#202020"/>
                </svg>
            </Link>
            <button onClick={generatePDF}>
                <svg xmlns="http://www.w3.org/2000/svg" width="38" height="38" viewBox="0 0 32 32">
                <path fill="#202020" d="M30 18v-2h-6v10h2v-4h3v-2h-3v-2zm-11 8h-4V16h4a3.003 3.003 0 0 1 3 3v4a3.003 3.003 0 0 1-3 3m-2-2h2a1.001 1.001 0 0 0 1-1v-4a1.001 1.001 0 0 0-1-1h-2zm-6-8H6v10h2v-3h3a2.003 2.003 0 0 0 2-2v-3a2.002 2.002 0 0 0-2-2m-3 5v-3h3l.001 3z"/>
                <path fill="#202020" d="M22 14v-4a.91.91 0 0 0-.3-.7l-7-7A.909.909 0 0 0 14 2H4a2.006 2.006 0 0 0-2 2v24a2 2 0 0 0 2 2h16v-2H4V4h8v6a2.006 2.006 0 0 0 2 2h6v2Zm-8-4V4.4l5.6 5.6Z"/>
                </svg>
            </button>
        </div>
    </div>
  )
}

