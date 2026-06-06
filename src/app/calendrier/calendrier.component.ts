import { ChangeDetectorRef, Component } from '@angular/core';
import { CalendarOptions, DateSelectArg, EventClickArg, EventApi } from '@fullcalendar/core';
import interactionPlugin from '@fullcalendar/interaction';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import listPlugin from '@fullcalendar/list';
import { INITIAL_EVENTS, createEventId } from '../Models/event-utils';
@Component({
  selector: 'app-calendrier',
  templateUrl: './calendrier.component.html',
  styleUrls: ['./calendrier.component.css']
})
export class CalendrierComponent {
   showEventModal = false;
  eventTitle: string = '';
  eventType: string = '';
  startDate: string = '';
  endDate: string = '';
  eventDescription: string = '';
  calendarVisible = true;
  currentEvents: EventApi[] = [];
  selectedDateInfo: DateSelectArg | null = null;

  notificationMessage: string = ''; // Propriété pour le message de notification
  notificationColor: string = ''; // Propriété pour la couleur de la notification

  constructor(private changeDetector: ChangeDetectorRef) {}

  calendarOptions: CalendarOptions = {
    plugins: [
      interactionPlugin,
      dayGridPlugin,
      timeGridPlugin,
      listPlugin,
    ],
    headerToolbar: {
      left: 'prev,next today',
      center: 'title',
      right: 'dayGridMonth,timeGridWeek,timeGridDay,listWeek'
    },
    initialView: 'dayGridMonth',
    weekends: true,
    editable: true,
    selectable: true,
    selectMirror: true,
    dayMaxEvents: true,
    select: this.handleDateSelect.bind(this),
    eventsSet: this.handleEvents.bind(this)
  };

  handleDateSelect(selectInfo: DateSelectArg) {
    this.showEventModal = true;
    this.selectedDateInfo = selectInfo;
    this.startDate = selectInfo.startStr;
    this.endDate = selectInfo.endStr || '';
  }

  addEvent() {
    if (this.selectedDateInfo && this.eventTitle && this.startDate) {
      const color = this.eventType === 'travail' ? 'rgba(83, 185, 88, 0.8)': this.eventType === 'personnel' ? 'rgba(255, 152, 0, 0.8)' : 'rgba(128, 128, 128, 0.5)';

      const calendarApi = this.selectedDateInfo.view.calendar;
      calendarApi.unselect();

      calendarApi.addEvent({
        id: createEventId(),
        title: this.eventTitle,
        start: this.startDate,
        end: this.endDate || undefined,
        allDay: this.selectedDateInfo.allDay,
        color: color,
        extendedProps: {
          description: this.eventDescription
        }
      });

      // Afficher le message de notification
      this.notificationMessage = 'Événement ajouté';
      this.notificationColor = color;

      // Réinitialiser les champs et fermer le modal
      this.eventTitle = '';
      this.eventType = '';
      this.startDate = '';
      this.endDate = '';
      this.eventDescription = '';
      this.showEventModal = false;

      // Masquer le message après 3 secondes
      setTimeout(() => {
        this.notificationMessage = '';
        this.notificationColor = '';
      }, 3000);
    }
  }

  closeModal() {
    this.showEventModal = false;
  }

  handleEvents(events: EventApi[]) {
    this.currentEvents = events;
    this.changeDetector.detectChanges();
  }
}