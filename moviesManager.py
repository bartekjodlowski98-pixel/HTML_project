import sqlite3
db = sqlite3.connect('movies.db')
def findMovie(key):
    cursor = db.cursor()
    cursor.execute('SELECT * FROM movies WHERE title LIKE ? OR actors LIKE ?', ("%" + key + "%", "%" + key + "%"))
    movies = cursor.fetchall()
    for row in movies:
        print('{0} {1} {2}'.format(row[1], row[2], row[3]))

#findMovie("Indi")
#findMovie("Connery")
#findMovie("Mat")
while True:
    key = input("Wyszukaj film lub aktora (q aby wyjść): ")

    if key == "q" or "Q":
        break

    findMovie(key)

db.close()