const express = require('express');
const app = express();
const port = 2001;
const students = [
    {
        id: 1,
        Title: 'its going',
        Name: 'Fola',
        Duration: '2mins 41secs',
        Song link: 'https://youtu.be/kIg3ChkOUHc?si=xV2XVfNOfVmizSTg',
        picture link: ''
    },
    {
        id: 2,
        Title: 'Update',
        Name: 'Burna Boy',
        Duration: '3mins 28secs',
        Song link: 'https://youtu.be/Lk4JOMOv-_U?si=jekg2xjQo_CjEOgE',
        picture link: ''
    },
    {
        id: 3,
        Title: 'FUN',
        Name: 'Rema',
        Duration: '3mins 09secs',
        Song link: 'https://youtu.be/pLJp_0lVlxo?si=hCpax2sPM3tD2gzJ',
        picture link: ''
    },
    {
        id: 4,
        Title: '10 kilo',
        Name: 'Davido',
        Duration: '2mins 39secs',
        Song link: 'https://youtu.be/svFcc1H6dQE?si=bw5yLP_cFR--Xjo0',
        picture link: ''
    },
    {
        id: 5,
        Title: 'skelewu',
        Name: 'Davido',
        Duration: '3mins 05secs',
        Song link: 'https://youtu.be/sqflXTvth3s?si=9jE_owtLg43QECrk',
        picture link: ''
    },
    {
        id: 6,
        Title: 'Assurance',
        Name: 'Davido',
        Duration: '4mins 08secs',
        Song-link: 'https://youtu.be/z0zNTLlf0eo?si=Rf-APy-oEWoBgs0O',
        picture link: ''
    },
    {
        id: 7,
        Title: 'March Am',
        Name: 'Rema',
        Duration: '4mins 08secs',
        Song-link: 'https://www.youtube.com/redirect?event=video_description&redir_token=QUFFLUhqblVPazYxMk9IOVJld1NPQl81OGFuWlB6R0thUXxBQ3Jtc0ttVXlZd3ZKLVpLLWZpVmt1YjRUMXA0bjF4Sy1QMFR6ZUJzSmVnYWIzZUZmSUFaYkpvczVsNUpva0dIc0YxbmdROF81ME5PWHNhQkF6TlJMRmJwOHFNOVNocHpJdlg4YXhxNVVTWkV4cEktalI1NTNidw&q=https%3A%2F%2Frema.lnk.to%2FHEIS&v=gHm4-o2yEI4',
        picture link: ''
    },
    {
        id: 8,
        Title: 'Azaman',
        Name: 'Rema',
        Duration: '4mins 08secs',
        Song-link: 'https://www.youtube.com/redirect?event=video_description&redir_token=QUFFLUhqblVPazYxMk9IOVJld1NPQl81OGFuWlB6R0thUXxBQ3Jtc0ttVXlZd3ZKLVpLLWZpVmt1YjRUMXA0bjF4Sy1QMFR6ZUJzSmVnYWIzZUZmSUFaYkpvczVsNUpva0dIc0YxbmdROF81ME5PWHNhQkF6TlJMRmJwOHFNOVNocHpJdlg4YXhxNVVTWkV4cEktalI1NTNidw&q=https%3A%2F%2Frema.lnk.to%2FHEIS&v=gHm4-o2yEI4',
        picture link: ''
    },
    {
        id: 9,
        Title: 'Hehehe',
        Name: 'Rema',
        Duration: '4mins 08secs',
        Song-link: 'https://www.youtube.com/redirect?event=video_description&redir_token=QUFFLUhqblVPazYxMk9IOVJld1NPQl81OGFuWlB6R0thUXxBQ3Jtc0ttVXlZd3ZKLVpLLWZpVmt1YjRUMXA0bjF4Sy1QMFR6ZUJzSmVnYWIzZUZmSUFaYkpvczVsNUpva0dIc0YxbmdROF81ME5PWHNhQkF6TlJMRmJwOHFNOVNocHpJdlg4YXhxNVVTWkV4cEktalI1NTNidw&q=https%3A%2F%2Frema.lnk.to%2FHEIS&v=gHm4-o2yEI4',
        picture link: ''
    },
    {
        id: 7,
        Title: 'Yayo',
        Name: 'Rema',
        Duration: '4mins 08secs',
        Song-link: 'https://www.youtube.com/redirect?event=video_description&redir_token=QUFFLUhqblVPazYxMk9IOVJld1NPQl81OGFuWlB6R0thUXxBQ3Jtc0ttVXlZd3ZKLVpLLWZpVmt1YjRUMXA0bjF4Sy1QMFR6ZUJzSmVnYWIzZUZmSUFaYkpvczVsNUpva0dIc0YxbmdROF81ME5PWHNhQkF6TlJMRmJwOHFNOVNocHpJdlg4YXhxNVVTWkV4cEktalI1NTNidw&q=https%3A%2F%2Frema.lnk.to%2FHEIS&v=gHm4-o2yEI4',
        picture link: ''
    },
    {
        id: 7,
        Title: 'Benin Boys',
        Name: 'Rema',
        Duration: '4mins 08secs',
        Song-link: 'https://www.youtube.com/redirect?event=video_description&redir_token=QUFFLUhqblVPazYxMk9IOVJld1NPQl81OGFuWlB6R0thUXxBQ3Jtc0ttVXlZd3ZKLVpLLWZpVmt1YjRUMXA0bjF4Sy1QMFR6ZUJzSmVnYWIzZUZmSUFaYkpvczVsNUpva0dIc0YxbmdROF81ME5PWHNhQkF6TlJMRmJwOHFNOVNocHpJdlg4YXhxNVVTWkV4cEktalI1NTNidw&q=https%3A%2F%2Frema.lnk.to%2FHEIS&v=gHm4-o2yEI4',
        picture link: ''
    },
    {
        id: 8,
        Title: 'Heis',
        Name: 'Rema',
        Duration: '4mins 08secs',
        Song-link: 'https://www.youtube.com/redirect?event=video_description&redir_token=QUFFLUhqblVPazYxMk9IOVJld1NPQl81OGFuWlB6R0thUXxBQ3Jtc0ttVXlZd3ZKLVpLLWZpVmt1YjRUMXA0bjF4Sy1QMFR6ZUJzSmVnYWIzZUZmSUFaYkpvczVsNUpva0dIc0YxbmdROF81ME5PWHNhQkF6TlJMRmJwOHFNOVNocHpJdlg4YXhxNVVTWkV4cEktalI1NTNidw&q=https%3A%2F%2Frema.lnk.to%2FHEIS&v=gHm4-o2yEI4',
        picture link: ''
    },
    {
        id: 9,
        Title: 'Ozeba',
        Name: 'Rema',
        Duration: '4mins 08secs',
        Song-link: 'https://www.youtube.com/redirect?event=video_description&redir_token=QUFFLUhqblVPazYxMk9IOVJld1NPQl81OGFuWlB6R0thUXxBQ3Jtc0ttVXlZd3ZKLVpLLWZpVmt1YjRUMXA0bjF4Sy1QMFR6ZUJzSmVnYWIzZUZmSUFaYkpvczVsNUpva0dIc0YxbmdROF81ME5PWHNhQkF6TlJMRmJwOHFNOVNocHpJdlg4YXhxNVVTWkV4cEktalI1NTNidw&q=https%3A%2F%2Frema.lnk.to%2FHEIS&v=gHm4-o2yEI4',
        picture link: ''
    },
    {
        id: 10,
        Title: 'War machine',
        Name: 'Rema',
        Duration: '4mins 08secs',
        Song-link: 'https://www.youtube.com/redirect?event=video_description&redir_token=QUFFLUhqblVPazYxMk9IOVJld1NPQl81OGFuWlB6R0thUXxBQ3Jtc0ttVXlZd3ZKLVpLLWZpVmt1YjRUMXA0bjF4Sy1QMFR6ZUJzSmVnYWIzZUZmSUFaYkpvczVsNUpva0dIc0YxbmdROF81ME5PWHNhQkF6TlJMRmJwOHFNOVNocHpJdlg4YXhxNVVTWkV4cEktalI1NTNidw&q=https%3A%2F%2Frema.lnk.to%2FHEIS&v=gHm4-o2yEI4',
        picture link: ''
    },
    {
        id: 11,
        Title: 'Egungun',
        Name: 'Rema',
        Duration: '4mins 08secs',
        Song-link: 'https://www.youtube.com/redirect?event=video_description&redir_token=QUFFLUhqblVPazYxMk9IOVJld1NPQl81OGFuWlB6R0thUXxBQ3Jtc0ttVXlZd3ZKLVpLLWZpVmt1YjRUMXA0bjF4Sy1QMFR6ZUJzSmVnYWIzZUZmSUFaYkpvczVsNUpva0dIc0YxbmdROF81ME5PWHNhQkF6TlJMRmJwOHFNOVNocHpJdlg4YXhxNVVTWkV4cEktalI1NTNidw&q=https%3A%2F%2Frema.lnk.to%2FHEIS&v=gHm4-o2yEI4',
        picture link: ''
    },
    {
        id: 12,
        Title: 'Villian',
        Name: 'Rema',
        Duration: '4mins 08secs',
        Song-link: 'https://www.youtube.com/redirect?event=video_description&redir_token=QUFFLUhqblVPazYxMk9IOVJld1NPQl81OGFuWlB6R0thUXxBQ3Jtc0ttVXlZd3ZKLVpLLWZpVmt1YjRUMXA0bjF4Sy1QMFR6ZUJzSmVnYWIzZUZmSUFaYkpvczVsNUpva0dIc0YxbmdROF81ME5PWHNhQkF6TlJMRmJwOHFNOVNocHpJdlg4YXhxNVVTWkV4cEktalI1NTNidw&q=https%3A%2F%2Frema.lnk.to%2FHEIS&v=gHm4-o2yEI4',
        picture link: ''
    },
{
        id: 13,
        Title: 'Now i know',
        Name: 'Rema',
        Duration: '4mins 08secs',
        Song-link: 'https://www.youtube.com/redirect?event=video_description&redir_token=QUFFLUhqblVPazYxMk9IOVJld1NPQl81OGFuWlB6R0thUXxBQ3Jtc0ttVXlZd3ZKLVpLLWZpVmt1YjRUMXA0bjF4Sy1QMFR6ZUJzSmVnYWIzZUZmSUFaYkpvczVsNUpva0dIc0YxbmdROF81ME5PWHNhQkF6TlJMRmJwOHFNOVNocHpJdlg4YXhxNVVTWkV4cEktalI1NTNidw&q=https%3A%2F%2Frema.lnk.to%2FHEIS&v=gHm4-o2yEI4',
        picture link: ''
    },
    {
        id: 14,
        Title: 'Beginning',
        Name: 'Ayo Maff',
        Duration: '2mins 25secs',
        Song-link: 'https://share.google/NqUDHc4fXsWJ6hxIu',
        picture link: ''
    },
    {
        id: 15,
        Title: 'Beginning',
        Name: 'Ayo Maff',
        Duration: '2mins 25secs',
        Song-link: 'https://share.google/YvY24Xif45B9LecKK',
        picture link: ''
    },
    {
        id: 16,
        Title: 'Felony',
        Name: 'Ayo Maff',
        Duration: '2mins 25secs',
        Song-link: 'https://share.google/YvY24Xif45B9LecKK',
        picture link: ''
    },
    {
        id: 17,
        Title: "Bado's Song",
        Name: 'Ayo Maff',
        Duration: '2mins 25secs',
        Song-link: 'https://share.google/YvY24Xif45B9LecKK',
        picture link: ''
    },
    {
        id: 18,
        Title: 'Realness',
        Name: 'Ayo Maff',
        Duration: '2mins 25secs',
        Song-link: 'https://share.google/YvY24Xif45B9LecKK',
        picture link: ''
    },
    {
        id: 19,
        Title: 'Igbalode',
        Name: 'Ayo Maff',
        Duration: '2mins 25secs',
        Song-link: 'https://share.google/YvY24Xif45B9LecKK',
        picture link: ''
    },
    {
        id: 20,
        Title: 'Oshimiri',
        Name: 'Ayo Maff',
        Duration: '2mins 25secs',
        Song-link: 'https://share.google/YvY24Xif45B9LecKK',
        picture link: ''
    },














    
]