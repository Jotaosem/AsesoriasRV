import pymysql

pymysql.install_as_MySQLdb()

import MySQLdb
# Monkey patch version to satisfy Django requirements
MySQLdb.version_info = (2, 2, 7, 'final', 0)
MySQLdb.mysql_version = (8, 0, 0, 'final', 0)
