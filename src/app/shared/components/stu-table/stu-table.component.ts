import { Component, OnInit } from '@angular/core';
import { Istu } from '../../models/Istu';
import { StuService } from '../../services/stu.service';

@Component({
  selector: 'app-stu-table',
  templateUrl: './stu-table.component.html',
  styleUrls: ['./stu-table.component.css']
})
export class StuTableComponent implements OnInit {
  stuArr: Istu[] = [];
  constructor(private _stuService: StuService) { }

  ngOnInit(): void {
    this.getalldata();
  }

  getalldata() {
    this._stuService.getfetchdata()
      .subscribe({
        next: (data) => {
          this.stuArr = data;
        },
        error: (err) => {
          console.log(err);
        }
      })

  }

  onRemoveStu(id: number) {
    this._stuService.getremovedata(id);
  }
  onEditStu(editstu: Istu) {
    console.log(editstu);
    this._stuService.editdatastu$.next(editstu);
  }
}
