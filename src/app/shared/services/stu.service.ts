import { Injectable } from '@angular/core';
import { Istu } from '../models/Istu';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StuService {
  editdatastu$:Subject<Istu>=new Subject<Istu>();
  STUDENT_ARRAY: Istu[] = [
    {
      id: 1,
      fname: 'Sanjana',
      lname: 'Awachat',
      email: 'sanjana@gmail.com',
      contact: '9876543210'
    },
    {
      id: 2,
      fname: 'Rahul',
      lname: 'Sharma',
      email: 'rahul@gmail.com',
      contact: '9876543211'
    },
    {
      id: 3,
      fname: 'Priya',
      lname: 'Patil',
      email: 'priya@gmail.com',
      contact: '9876543212'
    },
    {
      id: 4,
      fname: 'Amit',
      lname: 'Verma',
      email: 'amit@gmail.com',
      contact: '9876543213'
    },
    {
      id: 5,
      fname: 'Neha',
      lname: 'Joshi',
      email: 'neha@gmail.com',
      contact: '9876543214'
    }
  ];
  constructor() { }

  getfetchdata(): Observable<Istu[]> {
    return of(this.STUDENT_ARRAY)
  }

  getadddata(stuobj:Istu) {
this.STUDENT_ARRAY.unshift(stuobj);
  }
  getremovedata(id:number) {
let  getIndex= this.STUDENT_ARRAY.findIndex(t=>t.id===id);
console.log(getIndex);
this.STUDENT_ARRAY.splice(getIndex,1);
  }
  geteditdata(editdata:Istu) {
   console.log(editdata);


   
  }

  getupdatedata(updatedobj: Istu) {

  }

}
